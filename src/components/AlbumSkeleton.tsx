import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

interface AlbumSkeletonProps {
  delay?: number;
}

export function AlbumSkeleton({ delay = 0 }: AlbumSkeletonProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <div className="flex items-start gap-3">
            <motion.div
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="h-12 w-12 flex-shrink-0 rounded-lg bg-gray-200"
            />
            <div className="flex-1 space-y-2">
              <motion.div
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.1,
                }}
                className="h-4 w-20 rounded bg-gray-200"
              />
              <motion.div
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.2,
                }}
                className="h-4 w-full rounded bg-gray-200"
              />
              <motion.div
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.3,
                }}
                className="h-4 w-3/4 rounded bg-gray-200"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <motion.div
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.4,
            }}
            className="h-3 w-24 rounded bg-gray-200"
          />
        </CardContent>
      </Card>
    </motion.div>
  );
}
