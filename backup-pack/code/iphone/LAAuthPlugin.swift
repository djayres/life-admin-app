import Foundation
import AuthenticationServices
import Capacitor
import UIKit
import LocalAuthentication

/// Google sign-in for the iPhone app.
/// Google won't sign people in inside an app's own web view, so this opens Google's page in Apple's
/// secure sign-in sheet (ASWebAuthenticationSession). Google returns to wearelifeadmin.com, which
/// hands the result straight back here through the lifeadmin:// address.
@objc(LAAuthPlugin)
public class LAAuthPlugin: CAPPlugin, CAPBridgedPlugin, ASWebAuthenticationPresentationContextProviding {
    public let identifier = "LAAuthPlugin"
    public let jsName = "LAAuth"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "start", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "lockKind", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "unlock", returnType: CAPPluginReturnPromise)
    ]
    private var session: ASWebAuthenticationSession?

    @objc func start(_ call: CAPPluginCall) {
        guard let s = call.getString("url"), let url = URL(string: s) else {
            call.reject("No sign-in address")
            return
        }
        DispatchQueue.main.async {
            let session = ASWebAuthenticationSession(url: url, callbackURLScheme: "lifeadmin") { [weak self] callbackURL, error in
                self?.session = nil
                if let callbackURL = callbackURL {
                    call.resolve(["url": callbackURL.absoluteString])
                } else if let e = error as? ASWebAuthenticationSessionError, e.code == .canceledLogin {
                    call.reject("cancelled", "cancelled")
                } else {
                    call.reject(error?.localizedDescription ?? "Sign-in failed")
                }
            }
            session.presentationContextProvider = self
            session.prefersEphemeralWebBrowserSession = false
            self.session = session
            if !session.start() {
                self.session = nil
                call.reject("Couldn't open sign-in")
            }
        }
    }

    /// What the phone can use to lock the app: "face", "touch", "passcode" or "none".
    @objc func lockKind(_ call: CAPPluginCall) {
        let c = LAContext()
        var err: NSError?
        if c.canEvaluatePolicy(.deviceOwnerAuthenticationWithBiometrics, error: &err) {
            call.resolve(["kind": c.biometryType == .faceID ? "face" : (c.biometryType == .touchID ? "touch" : "passcode")])
        } else if c.canEvaluatePolicy(.deviceOwnerAuthentication, error: &err) {
            call.resolve(["kind": "passcode"])
        } else {
            call.resolve(["kind": "none"])
        }
    }

    /// Face ID (or the phone's passcode if Face ID fails).
    @objc func unlock(_ call: CAPPluginCall) {
        let c = LAContext()
        c.evaluatePolicy(.deviceOwnerAuthentication, localizedReason: call.getString("reason") ?? "Unlock Life Admin") { ok, _ in
            DispatchQueue.main.async { call.resolve(["ok": ok]) }
        }
    }

    public func presentationAnchor(for session: ASWebAuthenticationSession) -> ASPresentationAnchor {
        return self.bridge?.viewController?.view.window ?? ASPresentationAnchor()
    }
}

/// The app's main screen: Capacitor's normal screen plus our own plugins.
class MainViewController: CAPBridgeViewController {
    override open func capacitorDidLoad() {
        bridge?.registerPluginInstance(LAAuthPlugin())
    }
}
