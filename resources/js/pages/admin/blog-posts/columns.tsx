import { ColumnDef } from '@tanstack/react-table';
import { BlogPost } from '@/types';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Pencil, Trash2, Eye, EyeOff } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Link, router } from '@inertiajs/react';
import { Badge } from '@/components/ui/badge';
import blogPostRoutes from '@/routes/blog-posts';

export const getColumns = (
    onEdit: (post: BlogPost) => void,
): ColumnDef<BlogPost>[] => [
    {
        id: 'thumbnail',
        header: 'Thumbnail',
        cell: ({ row }) => {
            const post = row.original;
            return post.thumbnail_url ? (
                <img
                    src={post.thumbnail_url}
                    alt={post.title}
                    className="h-10 w-16 rounded-md object-cover"
                />
            ) : (
                <div className="h-10 w-16 rounded-md bg-muted flex items-center justify-center text-muted-foreground text-xs">
                    N/A
                </div>
            );
        },
    },
    {
        accessorKey: 'title',
        header: 'Title',
        cell: ({ row }) => (
            <Link href={blogPostRoutes.show.url(row.original.id)} className="max-w-[300px] truncate font-medium">
                {row.getValue('title')}
            </Link>
        ),
    },
    {
        accessorKey: 'author.name',
        header: 'Author',
    },
    {
        accessorKey: 'is_published',
        header: 'Status',
        cell: ({ row }) => {
            const isPublished = row.getValue('is_published') as boolean;
            return (
                <div className="flex items-center space-x-2">
                    {isPublished ? (
                        <Badge variant="default" className="bg-green-600 hover:bg-green-700">
                            <Eye className="mr-1 h-3 w-3" /> Published
                        </Badge>
                    ) : (
                        <Badge variant="secondary">
                            <EyeOff className="mr-1 h-3 w-3" /> Draft
                        </Badge>
                    )}
                </div>
            );
        },
    },
    {
        accessorKey: 'published_at',
        header: 'Published Date',
        cell: ({ row }) => {
            const date = row.getValue('published_at') as string;
            if (!date) return '-';
            return new Date(date).toLocaleDateString('id-ID', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
            });
        },
    },
    {
        id: 'actions',
        cell: ({ row }) => {
            const post = row.original;

            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => router.get(blogPostRoutes.show.url(post.id))}>
                            <Eye className="mr-2 h-4 w-4" /> View
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => onEdit(post)}>
                            <Pencil className="mr-2 h-4 w-4" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                            className="text-red-600"
                            onClick={() => {
                                if (
                                    confirm('Are you sure you want to delete this post?')
                                ) {
                                    router.delete(
                                        blogPostRoutes.destroy.url(post.id),
                                    );
                                }
                            }}
                        >
                            <Trash2 className="mr-2 h-4 w-4" /> Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
    },
];
