import { useEffect, useState } from 'react';
import { BlogPost } from '@/types';

interface UseBlogDetailReturn {
    post: BlogPost | null;
    loading: boolean;
    error: string | null;
}

export function useBlogDetail(slug: string): UseBlogDetailReturn {
    const [post, setPost] = useState<BlogPost | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                setLoading(true);
                setError(null);

                const response = await fetch(`/api/blog/${slug}`);

                if (!response.ok) {
                    throw new Error(`Failed to fetch blog post: ${response.statusText}`);
                }

                const data = await response.json();

                if (data.status === 'success') {
                    setPost(data.data);
                } else {
                    setError(data.message || 'Failed to load blog post');
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : 'An unexpected error occurred');
            } finally {
                setLoading(false);
            }
        };

        if (slug) {
            fetchPost();
        }
    }, [slug]);

    return { post, loading, error };
}
