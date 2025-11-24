import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LogOutIcon, MusicIcon, ChevronDownIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlbumSkeleton } from './AlbumSkeleton';
import { useAuth } from '@/hooks/useAuth';

interface Album {
  userId: number;
  id: number;
  title: string;
}

export function Albums() {
  const { logout } = useAuth();
  const [albums, setAlbums] = useState<Album[]>([]);
  const [displayCount, setDisplayCount] = useState(10);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  useEffect(() => {
    fetchAlbums();
  }, []);

  const fetchAlbums = async () => {
    try {
      setIsLoading(true);
      // Simular delay para mostrar skeleton
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const response = await fetch('https://jsonplaceholder.typicode.com/albums');
      const data = await response.json();
      setAlbums(data);
    } catch (error) {
      console.error('Error fetching albums:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadMore = async () => {
    setIsLoadingMore(true);
    // Simular delay
    await new Promise(resolve => setTimeout(resolve, 800));
    setDisplayCount(prev => prev + 10);
    setIsLoadingMore(false);
  };

  const displayedAlbums = albums.slice(0, displayCount);
  const hasMore = displayCount < albums.length;

  return (
    <div className="min-h-screen p-4 py-8 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-6xl"
      >
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-3xl font-bold text-foreground">Álbumes</h1>
            <p className="mt-1 text-muted-foreground">
              Explora la colección de álbumes disponibles
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Button
              onClick={() => logout()}
              variant="outline"
              className="gap-2 border-border bg-background hover:bg-destructive hover:text-destructive-foreground"
            >
              <LogOutIcon className="h-4 w-4" strokeWidth={2} />
              Cerrar Sesión
            </Button>
          </motion.div>
        </div>

        {/* Albums Grid */}
        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <AlbumSkeleton key={index} delay={index * 0.1} />
            ))}
          </div>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence>
                {displayedAlbums.map((album, index) => (
                  <motion.div
                    key={album.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className="group border-border bg-card transition-all hover:shadow-lg hover:border-primary/50 flex flex-col h-full">
                      <CardHeader className="pb-3 flex-1">
                        <div className="flex items-start gap-3">
                          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-1 transition-transform group-hover:scale-110">
                            <MusicIcon className="h-6 w-6 text-white" strokeWidth={2} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="mb-2 flex items-center gap-2">
                              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                                #{album.id}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                Usuario {album.userId}
                              </span>
                            </div>
                            <CardTitle className="text-base leading-tight text-foreground line-clamp-3 min-h-[3.6rem]">
                              {album.title}
                            </CardTitle>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0 pb-4">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">Álbum Musical</span>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-primary transition-colors hover:bg-primary hover:text-white"
                          >
                            <span className="text-xs font-medium">Ver más</span>
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 12 12"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              className="transition-transform group-hover:translate-x-0.5"
                            >
                              <path
                                d="M2 6H10M10 6L6 2M10 6L6 10"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </motion.button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Load More Button */}
            {hasMore && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-8 flex justify-center"
              >
                <Button
                  onClick={handleLoadMore}
                  disabled={isLoadingMore}
                  className="gap-2 bg-gradient-1 px-8 text-white hover:opacity-90"
                  size="lg"
                >
                  {isLoadingMore ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="h-4 w-4 rounded-full border-2 border-white border-t-transparent"
                      />
                      Cargando...
                    </>
                  ) : (
                    <>
                      Ver más
                      <ChevronDownIcon className="h-4 w-4" strokeWidth={2} />
                    </>
                  )}
                </Button>
              </motion.div>
            )}

            {/* Stats Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-8 text-center text-sm text-muted-foreground"
            >
              Mostrando {displayedAlbums.length} de {albums.length} álbumes
            </motion.div>
          </>
        )}
      </motion.div>
    </div>
  );
}
