"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Volume2, AlertTriangle, ImageIcon } from "lucide-react"

interface ClothingItem {
  id: string
  name: string
  phrase: string
  icon: string
  imageUrl?: string
  priority?: "urgent" | "important" | "normal"
}

const clothingItems: ClothingItem[] = [
  { id: "socks", name: "Ponerme las medias", phrase: "Quiero ponerme las medias", icon: "🧦", imageUrl: "/ponermeMedias.jpeg", priority: "normal" },
  { id: "shorts", name: "Ponerme la bermuda", phrase: "Quiero ponerme la bermuda", icon: "🩳", imageUrl: "/ponermeBermuda.jpeg", priority: "normal" },
  { id: "pants", name: "Ponerme el pantalón", phrase: "Quiero ponerme el pantalón", icon: "👖", imageUrl: "/ponermePantalon.jpeg", priority: "normal" },
  { id: "shirt", name: "Ponerme la camisa", phrase: "Quiero ponerme la camisa", icon: "👔", imageUrl: "/ponermeCamisa.jpeg", priority: "normal" },
  { id: "cap", name: "Ponerme la gorra", phrase: "Quiero ponerme la gorra", icon: "🧢", imageUrl: "/ponermeGorra.jpeg", priority: "normal" },
  { id: "flip-flops", name: "Ponerme chanclas", phrase: "Quiero ponerme chanclas", icon: "🩴", imageUrl: "/ponermeChanclas.jpeg", priority: "normal" },
  { id: "sport-shorts", name: "Ponerme la pantaloneta", phrase: "Quiero ponerme la pantaloneta", icon: "🩳", imageUrl: "/ponermePantaloneta.jpeg", priority: "normal" },
  { id: "tank-top", name: "Ponerme la camisilla", phrase: "Quiero ponerme la camisilla", icon: "🎽", imageUrl: "/ponermeCamisilla.jpeg", priority: "normal" },
  { id: "underwear", name: "Ponerme la ropa interior", phrase: "Quiero ponerme la ropa interior", icon: "🩲", imageUrl: "/ponermeRopaInterior.jpeg", priority: "normal" },
  { id: "pajamas", name: "Ponerme pijama", phrase: "Quiero ponerme pijama", icon: "🩱", imageUrl: "/ponermePijama.jpeg", priority: "normal" },
  { id: "watch", name: "Ponerme reloj", phrase: "Quiero ponerme reloj", icon: "⌚", imageUrl: "/ponermeReloj.jpeg", priority: "normal" },
  { id: "t-shirt", name: "Ponerme camiseta", phrase: "Quiero ponerme camiseta", icon: "👕", imageUrl: "/ponermeCamiseta.jpeg", priority: "normal" },
  { id: "shoes", name: "Ponerme zapatos", phrase: "Quiero ponerme zapatos", icon: "👞", imageUrl: "/ponermeZapatos.jpeg", priority: "normal" },
  { id: "belt", name: "Ponerme el cinturón", phrase: "Quiero ponerme el cinturón", icon: "👖", imageUrl: "/ponermeCinturon.jpeg", priority: "normal" },
  { id: "short", name: "Ponerme un short", phrase: "Quiero ponerme un short", icon: "🩳", imageUrl: "/ponermeUnShort.jpeg", priority: "normal" },
  { id: "dress", name: "Ponerme vestido", phrase: "Quiero ponerme vestido", icon: "👗", imageUrl: "/ponermeVestido.jpeg", priority: "normal" },
  { id: "sandals", name: "Ponerme sandalias", phrase: "Quiero ponerme sandalias", icon: "👡", imageUrl: "/ponermeSandalias.jpeg", priority: "normal" },
  { id: "accessories", name: "Ponerme accesorios", phrase: "Quiero ponerme accesorios", icon: "💍", imageUrl: "/ponermeAccesorios.jpeg", priority: "normal" },
  { id: "help-dress", name: "Necesito ayuda para vestirme", phrase: "Necesito ayuda para vestirme", icon: "🤝", imageUrl: "/NecesitoAyudaParaVestirme.jpeg", priority: "normal" },
  { id: "change-clothes", name: "Quiero cambiarme de ropa", phrase: "Quiero cambiarme de ropa", icon: "🔄", imageUrl: "/QuieroCambiarmeDeRopa.jpeg", priority: "normal" },

]

export default function AssistiveCommunicationApp() {
  const [isPlaying, setIsPlaying] = useState<string | null>(null)
  const [speechRate] = useState(0.8)

  const playAudio = (text: string, itemId: string, priority?: string) => {
    setIsPlaying(itemId)

    if ("speechSynthesis" in window) {
      speechSynthesis.cancel()

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = "es-ES"
      utterance.rate = priority === "urgent" ? 1.0 : speechRate
      utterance.pitch = priority === "urgent" ? 1.2 : 1
      utterance.volume = priority === "urgent" ? 1 : 0.9

      utterance.onend = () => setIsPlaying(null)
      utterance.onerror = () => setIsPlaying(null)

      speechSynthesis.speak(utterance)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-purple-800 mb-4">
            COMUNICADOR PERSONAL
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 font-medium mb-6">
            Toca cualquier opción para comunicar lo que necesitas
          </p>
        </div>

        {/* Clothing items grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 auto-rows-fr">
          {clothingItems
            .sort((a, b) => {
              const priorityOrder = { urgent: 0, important: 1, normal: 2 }
              return (priorityOrder[a.priority || "normal"] || 2) - (priorityOrder[b.priority || "normal"] || 2)
            })
            .map((item) => (
              <Card
                key={item.id}
                className={`border-2 cursor-pointer transition-all duration-200 overflow-hidden min-h-[280px] md:min-h-[320px] flex flex-col ${
                  item.priority === "urgent"
                    ? "bg-red-50 border-red-400 hover:bg-red-100"
                    : item.priority === "important"
                      ? "bg-yellow-50 border-yellow-400 hover:bg-yellow-100"
                      : "bg-white border-purple-300 hover:bg-purple-50"
                } ${isPlaying === item.id ? "ring-4 ring-purple-300 scale-105" : ""} hover:shadow-lg`}
                onClick={() => playAudio(item.phrase, item.id, item.priority)}
                role="button"
                tabIndex={0}
                aria-label={`${item.name}: ${item.phrase}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    playAudio(item.phrase, item.id, item.priority)
                  }
                }}
              >
                <div className="flex flex-col h-full">
                  {/* Imagen ocupa todo el espacio superior */}
                  <div className="flex-1 bg-gray-100 flex items-center justify-center overflow-hidden">
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <ImageIcon className="w-16 h-16 md:w-20 md:h-20 text-gray-400" />
                    )}
                  </div>
                  {/* Textos en la parte inferior */}
                  <div className="p-3 flex flex-col items-center text-center gap-1 bg-white">
                    <h3 className="text-xs md:text-sm font-bold text-gray-800 line-clamp-2">{item.name}</h3>
                    <div className="flex items-center gap-1 text-purple-600">
                      <Volume2 className={`w-3 h-3 ${isPlaying === item.id ? "animate-pulse" : ""}`} />
                      <span className="text-xs">
                        {isPlaying === item.id ? "..." : "Tocar"}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-12 p-6 bg-white/70 rounded-xl">
          <div className="flex items-center justify-center gap-4 text-lg text-gray-700">
            <div className="flex items-center gap-2">
              <Volume2 className="w-5 h-5 text-purple-600" />
              <span>Toca para escuchar</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
