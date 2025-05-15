// This service handles image recognition using TensorFlow.js

import * as tf from "@tensorflow/tfjs"
import { IMAGENET_CLASSES } from "./imagenet-classes"

// Load the MobileNetV2 model
let model: tf.LayersModel | null = null

async function loadModel() {
  if (model) return model

  try {
    // Load the model
    model = await tf.loadLayersModel("https://storage.googleapis.com/tfjs-models/tfjs/mobilenet_v2_1.0_224/model.json")
    return model
  } catch (error) {
    console.error("Failed to load model:", error)
    throw new Error("Failed to load the image recognition model")
  }
}

// Preprocess the image for the model
async function preprocessImage(file: File): Promise<tf.Tensor> {
  return new Promise((resolve, reject) => {
    try {
      const img = new window.Image() // Use window.Image instead of Image
      img.onload = () => {
        // Create a canvas to resize and normalize the image
        const canvas = document.createElement("canvas")
        canvas.width = 224
        canvas.height = 224
        const ctx = canvas.getContext("2d")

        if (!ctx) {
          reject(new Error("Could not get canvas context"))
          return
        }

        // Draw the image on the canvas (resizing it to 224x224)
        ctx.drawImage(img, 0, 0, 224, 224)

        // Get the image data from the canvas
        const imageData = ctx.getImageData(0, 0, 224, 224)

        // Convert the image data to a tensor
        const tensor = tf.browser
          .fromPixels(imageData)
          .toFloat()
          .div(tf.scalar(255)) // Normalize to [0, 1]
          .expandDims(0) // Add batch dimension

        resolve(tensor)
      }

      img.onerror = () => {
        reject(new Error("Failed to load image"))
      }

      // Load the image from the file
      img.src = URL.createObjectURL(file)
    } catch (error) {
      reject(error)
    }
  })
}

// Recognize the image and return predictions
export async function recognizeImage(file: File) {
  try {
    // Load the model if not already loaded
    const recognitionModel = await loadModel()

    // Preprocess the image
    const tensor = await preprocessImage(file)

    // Run inference
    const predictions = (await recognitionModel.predict(tensor)) as tf.Tensor

    // Get the top predictions
    const data = await predictions.data()

    // Clean up tensors
    tensor.dispose()
    predictions.dispose()

    // Map the predictions to class names and probabilities
    const result = Array.from(data)
      .map((probability, index) => ({
        className: IMAGENET_CLASSES[index],
        probability,
      }))
      .sort((a, b) => b.probability - a.probability)
      .slice(0, 10) // Get top 10 predictions

    return result
  } catch (error) {
    console.error("Recognition error:", error)
    throw new Error("Failed to recognize the image")
  }
}

// Function to warm up the model (preload it)
export async function warmupModel() {
  try {
    await loadModel()
    console.log("Model preloaded successfully")
  } catch (error) {
    console.error("Failed to preload model:", error)
  }
}

