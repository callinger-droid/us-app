import SwiftUI

// The iPhone app is a shell: one full-screen web view showing the same
// index.html as the website. All of the app's behaviour lives in that file.
@main
struct UsApp: App {
    var body: some Scene {
        WindowGroup {
            WebShell()
                .ignoresSafeArea()
                .preferredColorScheme(.dark) // light status bar text on the dark page
        }
    }
}

struct WebShell: UIViewControllerRepresentable {
    func makeUIViewController(context: Context) -> WebViewController { WebViewController() }
    func updateUIViewController(_ controller: WebViewController, context: Context) {}
}
