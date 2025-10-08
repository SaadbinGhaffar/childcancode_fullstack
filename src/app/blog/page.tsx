import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { blogPosts } from '@/lib/blog';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';

export default function BlogPage() {
  return (
    <div className="bg-background/80">
      <div className="container mx-auto py-16 md:py-24 px-4 md:px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold">
            Our{' '}
            <span className="bg-gradient-to-r from-accent to-primary text-transparent bg-clip-text">
              Blog
            </span>
          </h1>
          <p className="md:w-3/4 mx-auto mt-4 text-xl text-muted-foreground">
            Insights, tips, and stories from the world of kids' coding.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
          {blogPosts.map((post) => {
             const image = PlaceHolderImages.find((p) => p.id === post.image);
            return (
            <Card
              key={post.id}
              className="flex flex-col justify-between transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl bg-card/80"
            >
              <CardHeader>
                {image && (
                   <div className="aspect-video relative mb-4 overflow-hidden rounded-t-lg">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                )}
                <CardTitle className="text-xl font-bold">
                    <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">{post.title}</Link>
                </CardTitle>
                <CardDescription>{post.author} on {post.date}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-base text-muted-foreground">{post.excerpt}</p>
              </CardContent>
              <CardFooter>
                 <Link href={`/blog/${post.slug}`} className="text-primary font-semibold hover:underline">Read More &rarr;</Link>
              </CardFooter>
            </Card>
          )})}
        </div>
      </div>
    </div>
  );
}
