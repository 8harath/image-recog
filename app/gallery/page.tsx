"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Search, Filter, Grid3X3, List, SortAsc } from "lucide-react"
import Link from "next/link"
import NextImage from "next/image" // Rename to avoid conflict

// Sample data for the gallery
const sampleImages = [
  { id: 1, name: "Dog on beach", date: "2023-05-15", predictions: [["Golden Retriever", 0.85]] },
  { id: 2, name: "Cat in garden", date: "2023-05-20", predictions: [["Persian Cat", 0.92]] },
  { id: 3, name: "Mountain landscape", date: "2023-06-01", predictions: [["Mountain", 0.78]] },
  { id: 4, name: "City skyline", date: "2023-06-10", predictions: [["Skyscraper", 0.81]] },
  { id: 5, name: "Food plate", date: "2023-06-15", predictions: [["Pizza", 0.89]] },
  { id: 6, name: "Car on road", date: "2023-06-20", predictions: [["Sports Car", 0.94]] },
  { id: 7, name: "Flower closeup", date: "2023-06-25", predictions: [["Rose", 0.87]] },
  { id: 8, name: "Beach sunset", date: "2023-07-01", predictions: [["Sunset", 0.95]] },
  { id: 9, name: "Forest trail", date: "2023-07-05", predictions: [["Forest", 0.91]] },
  { id: 10, name: "Bird in flight", date: "2023-07-10", predictions: [["Eagle", 0.83]] },
  { id: 11, name: "Historical building", date: "2023-07-15", predictions: [["Castle", 0.79]] },
  { id: 12, name: "Person portrait", date: "2023-07-20", predictions: [["Face", 0.97]] },
]

export default function GalleryPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [searchQuery, setSearchQuery] = useState("")

  // Filter images based on search query
  const filteredImages = sampleImages.filter(
    (image) =>
      image.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      image.predictions.some(([label]) => label.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="flex items-center mb-8">
        <Link href="/">
          <Button variant="ghost" size="icon" className="mr-2">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <h1 className="text-3xl font-bold">Image Gallery</h1>
      </div>

      <Card className="p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500 dark:text-gray-400" />
            <Input
              type="search"
              placeholder="Search images or labels..."
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            <Button variant="outline" size="sm" className="flex items-center gap-1">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
            <Button variant="outline" size="sm" className="flex items-center gap-1">
              <SortAsc className="h-4 w-4" />
              Sort
            </Button>
            <div className="border rounded-md flex">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                className="rounded-r-none"
                onClick={() => setViewMode("grid")}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                className="rounded-l-none"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <Tabs defaultValue="all" className="mb-8">
        <TabsList>
          <TabsTrigger value="all">All Images</TabsTrigger>
          <TabsTrigger value="recent">Recent</TabsTrigger>
          <TabsTrigger value="favorites">Favorites</TabsTrigger>
          <TabsTrigger value="animals">Animals</TabsTrigger>
          <TabsTrigger value="objects">Objects</TabsTrigger>
          <TabsTrigger value="scenes">Scenes</TabsTrigger>
        </TabsList>
      </Tabs>

      {filteredImages.length === 0 ? (
        <div className="text-center py-12">
          <h3 className="text-xl font-medium mb-2">No images found</h3>
          <p className="text-gray-500 dark:text-gray-400">
            Try adjusting your search or filters to find what you're looking for.
          </p>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredImages.map((image) => (
            <Link href={`/recognize?id=${image.id}`} key={image.id}>
              <div className="group cursor-pointer">
                <div className="aspect-square relative rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 mb-2">
                  <NextImage
                    src={`/placeholder.svg?height=200&width=200&text=${encodeURIComponent(image.name)}`}
                    alt={image.name}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <h3 className="font-medium text-sm truncate">{image.name}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {image.predictions[0][0]}: {(image.predictions[0][1] * 100).toFixed(0)}%
                </p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredImages.map((image) => (
            <Link href={`/recognize?id=${image.id}`} key={image.id}>
              <Card className="p-4 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 relative rounded overflow-hidden bg-gray-100 dark:bg-gray-800 flex-shrink-0">
                    <NextImage
                      src={`/placeholder.svg?height=64&width=64&text=${encodeURIComponent(image.name.charAt(0))}`}
                      alt={image.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium">{image.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {image.predictions[0][0]}: {(image.predictions[0][1] * 100).toFixed(0)}%
                    </p>
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(image.date).toLocaleDateString()}
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}

      <div className="mt-8 flex justify-center">
        <Button variant="outline">Load More</Button>
      </div>
    </div>
  )
}

