import { Head, router } from '@inertiajs/react';
import { Plus, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/data-table';
import { getColumns } from './columns';
import { BlogPost, BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import adminBlogPostRoutes from '@/routes/blog-posts';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/admin/dashboard',
    },
    {
        title: 'Blog Posts',
        href: '/admin/blog-posts',
    },
];

interface Props {
    posts: BlogPost[];
}

export default function Index({ posts }: Props) {
    const handleEdit = (post: BlogPost) => {
        router.get(adminBlogPostRoutes.edit.url(post.id));
    };

    const handleCreate = () => {
        router.get(adminBlogPostRoutes.create.url());
    };

    const columns = getColumns(handleEdit);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Blog Posts" />

            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Blog Posts</h2>
                    <p className="text-muted-foreground">
                        Manage your website blog articles here.
                    </p>
                </div>
                <div className="flex items-center space-x-2">
                    <Button onClick={handleCreate}>
                        <Plus className="mr-2 h-4 w-4" /> Add Post
                    </Button>
                </div>
            </div>

            <div className="mt-8">
                {posts.length > 0 ? (
                    <DataTable columns={columns} data={posts} />
                ) : (
                    <div className="flex flex-col items-center justify-center space-y-4 rounded-lg border border-dashed p-20 text-center">
                        <div className="bg-muted flex h-12 w-12 items-center justify-center rounded-full">
                            <FileText className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold">No blog posts found</h3>
                            <p className="text-muted-foreground max-w-sm">
                                You haven't created any blog posts yet. Click the button above to start your first story.
                            </p>
                        </div>
                        <Button onClick={handleCreate}>
                            <Plus className="mr-2 h-4 w-4" /> Create My First Post
                        </Button>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
