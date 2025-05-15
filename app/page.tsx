import { Button } from "@/components/ui/button"
import { ArrowRight, Upload, Zap, Shield, ImageIcon } from "lucide-react"
import Link from "next/link"
import NextImage from "next/image" // Rename to avoid conflict

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-b from-background to-muted/30">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    Image Recognition Made Simple
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Upload any image and our AI will instantly identify objects with high accuracy using MobileNetV2
                    technology.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Link href="/recognize">
                    <Button size="lg" className="gap-2">
                      Try It Now
                      <ArrowRight size={16} />
                    </Button>
                  </Link>
                  <Link href="/gallery">
                    <Button size="lg" variant="outline">
                      View Gallery
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative w-full h-[350px] md:h-[400px] lg:h-[500px] overflow-hidden rounded-lg border shadow-xl">
                  <NextImage
                    src="/placeholder.svg?height=500&width=500"
                    alt="AI Image Recognition"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col items-start justify-end p-6">
                    <div className="bg-background/90 dark:bg-background/80 rounded-lg p-2 mb-2 shadow-lg">
                      <div className="text-sm font-medium">Golden Retriever: 85%</div>
                      <div className="text-sm font-medium">Labrador: 10%</div>
                      <div className="text-sm font-medium">Beagle: 3%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/50 dark:bg-muted/10">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">How It Works</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our application uses state-of-the-art MobileNetV2 technology to recognize objects in images with high
                  accuracy.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3 lg:gap-12 mt-8">
              <div className="flex flex-col items-center space-y-2 rounded-lg border p-6 shadow-sm bg-card">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Upload className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold">Upload</h3>
                <p className="text-center text-muted-foreground">
                  Upload any image from your device with our easy-to-use interface.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 rounded-lg border p-6 shadow-sm bg-card">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Zap className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold">Process</h3>
                <p className="text-center text-muted-foreground">
                  Our AI model processes the image and identifies objects in real-time.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 rounded-lg border p-6 shadow-sm bg-card">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Shield className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold">Results</h3>
                <p className="text-center text-muted-foreground">
                  View detailed results with confidence scores for each identified object.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Recognize Anything</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our model can identify over 1,000 different object categories with high accuracy.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="relative aspect-square rounded-lg overflow-hidden group">
                <NextImage
                  src="/placeholder.svg?height=300&width=300&text=Animals"
                  alt="Animals"
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                  <span className="text-white font-medium">Animals</span>
                </div>
              </div>
              <div className="relative aspect-square rounded-lg overflow-hidden group">
                <NextImage
                  src="/placeholder.svg?height=300&width=300&text=Objects"
                  alt="Objects"
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                  <span className="text-white font-medium">Objects</span>
                </div>
              </div>
              <div className="relative aspect-square rounded-lg overflow-hidden group">
                <NextImage
                  src="/placeholder.svg?height=300&width=300&text=Vehicles"
                  alt="Vehicles"
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                  <span className="text-white font-medium">Vehicles</span>
                </div>
              </div>
              <div className="relative aspect-square rounded-lg overflow-hidden group">
                <NextImage
                  src="/placeholder.svg?height=300&width=300&text=Nature"
                  alt="Nature"
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                  <span className="text-white font-medium">Nature</span>
                </div>
              </div>
            </div>

            <div className="flex justify-center mt-8">
              <Link href="/recognize">
                <Button size="lg" className="gap-2">
                  <ImageIcon className="h-5 w-5" />
                  Try Image Recognition
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

