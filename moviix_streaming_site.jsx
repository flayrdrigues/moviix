// Moviix - Site de Streaming estilo Netflix (Frontend em React + Tailwind)
// Estrutura com Home, grid de vídeos e player

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayCircle } from "lucide-react";

const videos = [
  {
    id: 1,
    title: "O Silêncio da Noite",
    thumbnail: "https://placehold.co/400x225?text=Filme+1",
    url: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 2,
    title: "Sombras do Passado",
    thumbnail: "https://placehold.co/400x225?text=Filme+2",
    url: "https://www.w3schools.com/html/movie.mp4",
  },
  // Adicione mais vídeos conforme necessário
];

export default function Moviix() {
  const [selectedVideo, setSelectedVideo] = useState(null);

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="px-8 py-4 bg-zinc-900 flex items-center justify-between shadow">
        <h1 className="text-2xl font-bold tracking-wide text-red-600">Moviix</h1>
        <Button variant="ghost" className="text-white hover:text-red-500">Entrar</Button>
      </header>

      <main className="px-8 py-6">
        {selectedVideo ? (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-2">Assistindo: {selectedVideo.title}</h2>
            <video src={selectedVideo.url} controls autoPlay className="w-full max-w-4xl mx-auto rounded-xl shadow-lg" />
            <div className="text-center mt-4">
              <Button onClick={() => setSelectedVideo(null)} variant="secondary">Voltar ao catálogo</Button>
            </div>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold mb-6">Catálogo de Filmes</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {videos.map((video) => (
                <Card key={video.id} className="bg-zinc-800 hover:bg-zinc-700 transition">
                  <img src={video.thumbnail} alt={video.title} className="w-full rounded-t-xl" />
                  <CardContent className="p-4">
                    <h3 className="text-lg font-semibold mb-2">{video.title}</h3>
                    <Button onClick={() => setSelectedVideo(video)} className="w-full flex items-center gap-2">
                      <PlayCircle size={20} /> Assistir
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
      </main>

      <footer className="text-center text-zinc-500 text-sm py-6">© 2025 Moviix. Todos os direitos reservados.</footer>
    </div>
  );
}
