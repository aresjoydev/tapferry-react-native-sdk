Pod::Spec.new do |s|
  s.name         = "tapferry-react-native-sdk"
  s.version      = "1.0.0"
  s.summary      = "TapFerry Deep Link SDK for React Native"
  s.homepage     = "https://tapferry.com"
  s.license      = { :type => "Proprietary", :file => "LICENSE" }
  s.author       = "Aresjoy Inc."
  s.source       = { :git => "https://github.com/aresjoydev/tapferry-react-native-sdk.git", :tag => s.version }
  s.platform     = :ios, '15.0'
  s.swift_version = '5.9'

  s.source_files = "ios/**/*.{swift,m}"
  s.vendored_frameworks = "ios/Frameworks/TapFerryCore.xcframework"

  s.dependency "React-Core"
end
