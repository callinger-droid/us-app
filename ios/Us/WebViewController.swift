import UIKit
import WebKit

/// Shows the web app in a full-screen web view. The files come from inside the
/// app (they are copied in from the repository root when the app is built), so
/// it opens with no connection.
final class WebViewController: UIViewController, WKNavigationDelegate, WKUIDelegate {
    // The page's address inside the app. Everything the app saves (loved cards,
    // settings, own questions) is stored against this address, so changing it
    // would make every phone start again empty.
    static let scheme = "us-app"
    static let home = URL(string: "us-app://local/index.html")!

    private static let pageBackground = UIColor(red: 9 / 255, green: 6 / 255, blue: 6 / 255, alpha: 1) // #090606

    private var webView: WKWebView!

    override func loadView() {
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(BundledFiles(), forURLScheme: Self.scheme)
        config.userContentController.addUserScript(WKUserScript(
            source: Self.viewportScript, injectionTime: .atDocumentEnd, forMainFrameOnly: true))

        webView = WKWebView(frame: .zero, configuration: config)
        webView.navigationDelegate = self
        webView.uiDelegate = self
        webView.isOpaque = false
        webView.backgroundColor = Self.pageBackground
        webView.scrollView.backgroundColor = Self.pageBackground
        webView.scrollView.contentInsetAdjustmentBehavior = .never
        webView.scrollView.bounces = false
        webView.allowsLinkPreview = false
        #if DEBUG
        webView.isInspectable = true // Safari on the Mac can inspect the page in test builds
        #endif
        view = webView
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        webView.load(URLRequest(url: Self.home))
    }

    // The page fills the whole screen and keeps clear of the notch and the home
    // bar with its own padding, as it does when added to the Home Screen.
    private static let viewportScript = """
    (function () {
      var meta = document.querySelector('meta[name="viewport"]');
      if (meta && meta.content.indexOf('viewport-fit') < 0) meta.content += ', viewport-fit=cover';
    })();
    """

    // MARK: Links

    // The app's own pages stay in the web view. A link to anywhere else opens in Safari.
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let url = action.request.url, let scheme = url.scheme?.lowercased() else {
            return decisionHandler(.cancel)
        }
        if [Self.scheme, "about", "blob", "data"].contains(scheme) { return decisionHandler(.allow) }
        if action.targetFrame?.isMainFrame == false { return decisionHandler(.allow) }
        if ["https", "http", "mailto", "tel", "sms"].contains(scheme) { UIApplication.shared.open(url) }
        decisionHandler(.cancel)
    }

    // iOS can stop the page while the app is in the background. Without this the
    // app would come back as an empty screen.
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        webView.load(URLRequest(url: Self.home))
    }

    // MARK: Pop-up questions

    // A web view shows nothing for confirm() and alert() unless the app draws them.
    func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
        guard presentedViewController == nil else { return completionHandler(false) }
        let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: "Cancel", style: .cancel) { _ in completionHandler(false) })
        alert.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler(true) })
        present(alert, animated: true)
    }

    func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
        guard presentedViewController == nil else { return completionHandler() }
        let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler() })
        present(alert, animated: true)
    }
}

/// Hands the web view the app's files. Only the files named here can be read.
final class BundledFiles: NSObject, WKURLSchemeHandler {
    private let types = [
        "index.html": "text/html; charset=utf-8",
        "icon.svg": "image/svg+xml",
        "icon-192.png": "image/png",
    ]

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url else { return task.didFailWithError(URLError(.badURL)) }
        let name = url.path.trimmingCharacters(in: CharacterSet(charactersIn: "/"))
        let file = name.isEmpty ? "index.html" : name

        guard let type = types[file],
              let location = Bundle.main.url(forResource: file, withExtension: nil),
              let data = try? Data(contentsOf: location) else {
            let missing = HTTPURLResponse(url: url, statusCode: 404, httpVersion: "HTTP/1.1", headerFields: nil)!
            task.didReceive(missing)
            task.didReceive(Data())
            return task.didFinish()
        }
        // no-store: after an update the new index.html must be the one shown
        let found = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: [
            "Content-Type": type,
            "Content-Length": String(data.count),
            "Cache-Control": "no-store",
        ])!
        task.didReceive(found)
        task.didReceive(data)
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}
}
