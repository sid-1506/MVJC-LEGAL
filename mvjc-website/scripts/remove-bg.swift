// Removes the background from a photo using macOS Vision subject lifting
// (the same feature as "Copy Subject" in Photos). macOS 14 or later.
//
// Usage: swift scripts/remove-bg.swift <input.jpg> <output.png>

import AppKit
import CoreImage
import Vision

let args = CommandLine.arguments
guard args.count == 3 else {
    FileHandle.standardError.write("Usage: swift remove-bg.swift <input> <output.png>\n".data(using: .utf8)!)
    exit(2)
}

let inputURL = URL(fileURLWithPath: args[1])
let outputURL = URL(fileURLWithPath: args[2])

guard let image = CIImage(contentsOf: inputURL) else {
    FileHandle.standardError.write("Could not read \(args[1])\n".data(using: .utf8)!)
    exit(1)
}

let handler = VNImageRequestHandler(ciImage: image)
let request = VNGenerateForegroundInstanceMaskRequest()

do {
    try handler.perform([request])
    guard let result = request.results?.first else {
        FileHandle.standardError.write("No foreground subject found\n".data(using: .utf8)!)
        exit(1)
    }
    let buffer = try result.generateMaskedImage(
        ofInstances: result.allInstances,
        from: handler,
        croppedToInstancesExtent: true
    )
    let masked = CIImage(cvPixelBuffer: buffer)
    let context = CIContext()
    try context.writePNGRepresentation(
        of: masked,
        to: outputURL,
        format: .RGBA8,
        colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!
    )
    print("Wrote \(outputURL.path) (\(Int(masked.extent.width))x\(Int(masked.extent.height)))")
} catch {
    FileHandle.standardError.write("Vision failed: \(error)\n".data(using: .utf8)!)
    exit(1)
}
