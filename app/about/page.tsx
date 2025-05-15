import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Github, Twitter, Linkedin, Mail } from "lucide-react"
import Link from "next/link"
import NextImage from "next/image" // Rename to avoid conflict

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="flex items-center mb-8">
        <Link href="/">
          <Button variant="ghost" size="icon" className="mr-2">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <h1 className="text-3xl font-bold">About</h1>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold mb-4">Image Recognition App</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Our image recognition application uses state-of-the-art machine learning technology to identify objects in
            images with high accuracy. Built on the MobileNetV2 architecture, our system can recognize thousands of
            different objects across various categories.
          </p>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Whether you're a researcher, student, or just curious about AI, our tool provides an easy-to-use interface
            for exploring the capabilities of modern computer vision systems.
          </p>
          <h3 className="text-xl font-semibold mt-6 mb-3">Technology Stack</h3>
          <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
            <li>Frontend: Next.js with React and Tailwind CSS</li>
            <li>Model: TensorFlow.js with MobileNetV2 pre-trained on ImageNet</li>
            <li>Deployment: Vercel</li>
            <li>Image Processing: Client-side with Canvas API</li>
          </ul>
        </div>

        <div className="relative rounded-lg overflow-hidden h-[400px]">
          <NextImage
            src="/placeholder.svg?height=400&width=600&text=AI+Vision"
            alt="AI Vision Technology"
            fill
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-6 text-center">How It Works</h2>
        <div className="grid gap-8 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Image Processing</CardTitle>
              <CardDescription>Preparing images for analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 dark:text-gray-300">
                When you upload an image, our system resizes it to 224x224 pixels and normalizes the pixel values to
                prepare it for the neural network. This preprocessing ensures consistent results regardless of the
                original image size.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Neural Network</CardTitle>
              <CardDescription>Deep learning model analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 dark:text-gray-300">
                The preprocessed image is fed into our MobileNetV2 neural network, which has been trained on over a
                million images from the ImageNet dataset. The network extracts features from the image through multiple
                convolutional layers.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Classification</CardTitle>
              <CardDescription>Identifying objects with confidence</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 dark:text-gray-300">
                The final layer of the network produces a probability distribution across 1,000 different object
                categories. We display the top predictions, showing you what objects the model has identified along with
                confidence scores.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="mt-16 mb-8">
        <h2 className="text-2xl font-bold mb-6 text-center">Our Team</h2>
        <div className="flex justify-center">
          <div className="text-center max-w-md">
            <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-4 relative">
              <NextImage
                src="/placeholder.svg?height=128&width=128&text=JS"
                alt="Team Member"
                fill
                className="object-cover"
              />
            </div>
            <h3 className="font-bold">Jane Smith</h3>
            <p className="text-gray-500 dark:text-gray-400">Lead Developer</p>
            <p className="mt-2 text-gray-700 dark:text-gray-300">
              Jane is an AI specialist with over 8 years of experience in computer vision and machine learning. She led
              the development of our image recognition system, focusing on accuracy and performance optimization.
            </p>
            <div className="flex justify-center mt-4 space-x-2">
              <Button variant="ghost" size="icon">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Github className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Linkedin className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 bg-gray-50 dark:bg-gray-900 rounded-xl p-8">
        <h2 className="text-2xl font-bold mb-6 text-center">Contact Us</h2>
        <div className="max-w-md mx-auto">
          <p className="text-center text-gray-700 dark:text-gray-300 mb-6">
            Have questions or feedback about our image recognition application? We'd love to hear from you!
          </p>
          <div className="flex justify-center space-x-4">
            <Button className="gap-2">
              <Mail className="h-4 w-4" />
              Email Us
            </Button>
            <Button variant="outline" className="gap-2">
              <Github className="h-4 w-4" />
              GitHub
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

