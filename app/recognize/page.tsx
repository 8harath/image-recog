"use client"

import type React from "react"

import { useState, useRef, useCallback } from "react"
import { Upload, ImageIcon, Loader2, ArrowLeft, Save, Share2, Info, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import Link from "next/link"
import NextImage from "next/image" // Rename to avoid conflict with native Image
import { recognizeImage } from "@/lib/recognition-service"
import { useToast } from "@/hooks/use-toast"

// Define the prediction type
type Prediction = {
  className: string
  probability: number
}

export default function RecognizePage() {
  const [image, setImage] = useState<string | null>(null)
  const [predictions, setPredictions] = useState<Prediction[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [confidenceThreshold, setConfidenceThreshold] = useState(0.1) // 10% minimum confidence
  const [processingProgress, setProcessingProgress] = useState(0)
  const [modelDetails, setModelDetails] = useState({
    name: "MobileNetV2",
    processingTime: 0,
    imageSize: { width: 0, height: 0 },
    fileType: "",
    fileSize: 0,
  })
  const [advancedMode, setAdvancedMode] = useState(false)

  const fileInputRef = useRef<HTMLInputElement>(null)
  const { toast } = useToast()

  // Simulate progress during processing
  const simulateProgress = useCallback(() => {
    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 15
      if (progress > 95) {
        progress = 95
        clearInterval(interval)
      }
      setProcessingProgress(progress)
    }, 200)

    return () => clearInterval(interval)
  }, [])

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Check if file is an image
    if (!file.type.startsWith("image/")) {
      setError("Please upload a valid image file (JPEG or PNG)")
      toast({
        title: "Invalid file",
        description: "Please upload a valid image file (JPEG or PNG)",
        variant: "destructive",
      })
      return
    }

    setError(null)
    setIsProcessing(true)
    setProcessingProgress(0)
    const progressCleanup = simulateProgress()

    try {
      // Display the image
      const imageUrl = URL.createObjectURL(file)
      setImage(imageUrl)

      // Get image dimensions - FIX: Use window.Image instead of Image
      const img = new window.Image()
      img.onload = () => {
        setModelDetails((prev) => ({
          ...prev,
          imageSize: { width: img.width, height: img.height },
          fileType: file.type.split("/")[1].toUpperCase(),
          fileSize: Math.round(file.size / 1024), // KB
        }))
      }
      img.src = imageUrl

      // Process the image
      const startTime = performance.now()
      const results = await recognizeImage(file)
      const endTime = performance.now()

      // Update model details with processing time
      setModelDetails((prev) => ({
        ...prev,
        processingTime: ((endTime - startTime) / 1000).toFixed(2),
      }))

      // Filter predictions by confidence threshold
      const filteredPredictions = results.filter((pred) => pred.probability > confidenceThreshold)

      setPredictions(filteredPredictions)
      setProcessingProgress(100)

      toast({
        title: "Image processed successfully",
        description: `Found ${filteredPredictions.length} objects with confidence above ${confidenceThreshold * 100}%`,
      })
    } catch (err) {
      console.error(err)
      setError("An error occurred while processing the image")
      toast({
        title: "Processing error",
        description: "Failed to process the image. Please try again.",
        variant: "destructive",
      })
    } finally {
      clearTimeout(progressCleanup)
      setTimeout(() => {
        setIsProcessing(false)
      }, 500)
    }
  }

  const handleUploadClick = () => {
    fileInputRef.current?.click()
  }

  const handleThresholdChange = (value: number[]) => {
    const threshold = value[0]
    setConfidenceThreshold(threshold)

    // Re-filter existing predictions based on new threshold
    if (predictions.length > 0) {
      const allPredictions = predictions.filter((pred) => pred.probability > threshold)
      setPredictions(allPredictions)
    }
  }

  const handleSaveImage = () => {
    if (!image) return

    // Create a temporary anchor element to download the image
    const a = document.createElement("a")
    a.href = image
    a.download = `recognized-image-${Date.now()}.jpg`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)

    toast({
      title: "Image saved",
      description: "The image has been saved to your device",
    })
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="flex items-center mb-8">
        <Link href="/">
          <Button variant="ghost" size="icon" className="mr-2">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <h1 className="text-3xl font-bold">Image Recognition</h1>

        <div className="ml-auto flex items-center gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="sm" className="gap-1" onClick={() => setAdvancedMode(!advancedMode)}>
                  <Settings className="h-4 w-4" />
                  {advancedMode ? "Simple Mode" : "Advanced Mode"}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Toggle between simple and advanced recognition settings</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="p-6 shadow-lg rounded-xl h-full">
            <div className="flex flex-col h-full">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">Image Preview</h2>
                {image && !isProcessing && (
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex items-center gap-1" onClick={handleSaveImage}>
                      <Save className="h-4 w-4" />
                      Save
                    </Button>
                    <Button variant="outline" size="sm" className="flex items-center gap-1">
                      <Share2 className="h-4 w-4" />
                      Share
                    </Button>
                  </div>
                )}
              </div>

              <div className="flex-1 bg-muted rounded-lg flex items-center justify-center relative min-h-[400px]">
                {isProcessing && (
                  <div className="absolute inset-0 bg-background/80 flex flex-col items-center justify-center z-10 rounded-lg">
                    <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
                    <span className="text-foreground mb-2">Processing image...</span>
                    <Progress value={processingProgress} className="w-1/2 mt-2" />
                    <span className="text-sm text-muted-foreground mt-2">
                      {processingProgress < 100 ? "Analyzing image content..." : "Finalizing results..."}
                    </span>
                  </div>
                )}

                {image ? (
                  <div className="relative w-full h-full min-h-[400px]">
                    <NextImage
                      src={image || "/placeholder.svg"}
                      alt="Uploaded image"
                      fill
                      className="object-contain rounded-lg"
                    />

                    {predictions.length > 0 && !isProcessing && (
                      <div className="absolute top-4 left-4 bg-black/70 text-white p-3 rounded-lg max-w-[80%]">
                        {predictions.slice(0, 5).map((prediction, index) => (
                          <div key={index} className="text-sm font-medium">
                            {prediction.className}: {(prediction.probability * 100).toFixed(1)}%
                          </div>
                        ))}
                        {predictions.length > 5 && (
                          <div className="text-xs mt-1 text-gray-300">+{predictions.length - 5} more predictions</div>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center p-8">
                    <div className="flex flex-col items-center justify-center gap-4">
                      <div className="rounded-full bg-muted-foreground/10 p-6">
                        <ImageIcon size={48} className="text-muted-foreground" />
                      </div>
                      <h3 className="text-xl font-medium">No image selected</h3>
                      <p className="text-muted-foreground max-w-md">
                        Upload an image to begin the recognition process. We support JPEG and PNG formats.
                      </p>
                      <Button onClick={handleUploadClick} className="mt-2">
                        <Upload size={16} className="mr-2" />
                        Select Image
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {error && <div className="mt-4 bg-destructive/10 text-destructive p-4 rounded-lg">{error}</div>}

              {image && (
                <div className="mt-4 flex justify-center">
                  <Button onClick={handleUploadClick} variant="outline">
                    <Upload size={16} className="mr-2" />
                    Upload Another Image
                  </Button>
                </div>
              )}
            </div>
          </Card>
        </div>

        <div>
          {advancedMode && (
            <Card className="p-6 shadow-lg rounded-xl mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Recognition Settings</h2>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <Info className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Adjust settings to fine-tune the recognition process</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label htmlFor="confidence-threshold">
                      Confidence Threshold: {(confidenceThreshold * 100).toFixed(0)}%
                    </Label>
                  </div>
                  <Slider
                    id="confidence-threshold"
                    min={0.01}
                    max={0.99}
                    step={0.01}
                    defaultValue={[confidenceThreshold]}
                    onValueChange={handleThresholdChange}
                  />
                  <p className="text-xs text-muted-foreground">
                    Only show predictions with confidence above this threshold
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="multi-object">Multi-object Detection</Label>
                    <p className="text-xs text-muted-foreground">Detect multiple objects in the same image</p>
                  </div>
                  <Switch id="multi-object" defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="high-precision">High Precision Mode</Label>
                    <p className="text-xs text-muted-foreground">Slower but more accurate recognition</p>
                  </div>
                  <Switch id="high-precision" />
                </div>
              </div>
            </Card>
          )}

          <Card className="p-6 shadow-lg rounded-xl">
            <h2 className="text-xl font-semibold mb-6">Results</h2>

            {!image && !isProcessing ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">Upload an image to see recognition results</p>
              </div>
            ) : isProcessing ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">Analyzing image...</p>
              </div>
            ) : (
              <Tabs defaultValue="predictions" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-4">
                  <TabsTrigger value="predictions">Predictions</TabsTrigger>
                  <TabsTrigger value="details">Details</TabsTrigger>
                </TabsList>
                <TabsContent value="predictions" className="space-y-4">
                  {predictions.length > 0 ? (
                    predictions.map((prediction, index) => (
                      <div key={index} className="flex flex-col gap-1.5">
                        <div className="flex justify-between">
                          <span className="font-medium">{prediction.className}</span>
                          <span className="font-bold">{(prediction.probability * 100).toFixed(1)}%</span>
                        </div>
                        <Progress value={prediction.probability * 100} className="h-2" />
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-4">
                      <p className="text-muted-foreground">
                        No objects detected with confidence above {(confidenceThreshold * 100).toFixed(0)}%
                      </p>
                      {advancedMode && (
                        <p className="text-sm text-muted-foreground mt-2">Try lowering the confidence threshold</p>
                      )}
                    </div>
                  )}
                </TabsContent>
                <TabsContent value="details">
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="font-medium text-muted-foreground">Model</div>
                      <div>{modelDetails.name}</div>

                      <div className="font-medium text-muted-foreground">Processing Time</div>
                      <div>{modelDetails.processingTime} seconds</div>

                      <div className="font-medium text-muted-foreground">Image Size</div>
                      <div>
                        {modelDetails.imageSize.width} x {modelDetails.imageSize.height} px
                      </div>

                      <div className="font-medium text-muted-foreground">File Type</div>
                      <div>{modelDetails.fileType}</div>

                      <div className="font-medium text-muted-foreground">File Size</div>
                      <div>{modelDetails.fileSize} KB</div>
                    </div>

                    <div className="pt-4 border-t">
                      <h3 className="font-medium mb-2">Technical Details</h3>
                      <p className="text-sm text-muted-foreground">
                        This image was processed using a pre-trained MobileNetV2 model with ImageNet weights. The model
                        was trained on 1.4 million images across 1,000 categories.
                      </p>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            )}
          </Card>

          <Card className="p-6 shadow-lg rounded-xl mt-6">
            <h2 className="text-xl font-semibold mb-4">Recent Images</h2>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className="aspect-square relative rounded-md overflow-hidden bg-muted">
                  <NextImage
                    src={`/placeholder.svg?height=100&width=100`}
                    alt={`Recent image ${item}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Link href="/gallery">
                <Button variant="link" className="p-0 h-auto">
                  View all images
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/jpeg,image/png"
        className="hidden"
      />
    </div>
  )
}

