import { Head, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Discount, BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { FormEventHandler } from 'react';
import discountRoutes from '@/routes/discounts';

interface Props {
    discount: Discount | null;
}

export default function Form({ discount }: Props) {
    const { data, setData, post, put, processing, errors } = useForm({
        code: discount?.code || '',
        type: discount?.type || 'fixed',
        value: discount?.value || '',
        min_order: discount?.min_order || '0',
        max_discount: discount?.max_discount || '',
        usage_limit: discount?.usage_limit || '',
        starts_at: discount?.starts_at ? new Date(discount.starts_at).toISOString().split('T')[0] : '',
        expires_at: discount?.expires_at ? new Date(discount.expires_at).toISOString().split('T')[0] : '',
        is_active: discount?.is_active ?? true,
    });

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Discounts', href: discountRoutes.index.url() },
        { title: discount ? 'Edit Discount' : 'Add Discount', href: '#' },
    ];

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        if (discount) {
            put(discountRoutes.update.url(discount.id));
        } else {
            post(discountRoutes.store.url());
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={discount ? 'Edit Discount' : 'Add Discount'} />

            <div className="mx-auto max-w-2xl pb-10">
                <Card>
                    <CardHeader>
                        <CardTitle>{discount ? 'Edit Discount' : 'Add Discount'}</CardTitle>
                        <CardDescription>
                            {discount ? 'Update the details for this promotional code.' : 'Fill in the details for the new promotional code.'}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="code">Promo Code</Label>
                                <Input
                                    id="code"
                                    value={data.code}
                                    onChange={(e) => setData('code', e.target.value)}
                                    placeholder="e.g. SAVED10"
                                    required
                                />
                                {errors.code && <p className="text-sm text-red-500">{errors.code}</p>}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="type">Discount Type</Label>
                                    <Select
                                        value={data.type}
                                        onValueChange={(value) => setData('type', value as any)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="fixed">Fixed Amount (IDR)</SelectItem>
                                            <SelectItem value="percentage">Percentage (%)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.type && <p className="text-sm text-red-500">{errors.type}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="value">Value</Label>
                                    <Input
                                        id="value"
                                        type="number"
                                        step="0.01"
                                        value={data.value}
                                        onChange={(e) => setData('value', e.target.value)}
                                        required
                                    />
                                    {errors.value && <p className="text-sm text-red-500">{errors.value}</p>}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="min_order">Minimum Order Amount</Label>
                                    <Input
                                        id="min_order"
                                        type="number"
                                        step="0.01"
                                        value={data.min_order}
                                        onChange={(e) => setData('min_order', e.target.value)}
                                        required
                                    />
                                    {errors.min_order && <p className="text-sm text-red-500">{errors.min_order}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="max_discount">Max Discount Amount (Optional)</Label>
                                    <Input
                                        id="max_discount"
                                        type="number"
                                        step="0.01"
                                        value={data.max_discount}
                                        onChange={(e) => setData('max_discount', e.target.value)}
                                    />
                                    {errors.max_discount && <p className="text-sm text-red-500">{errors.max_discount}</p>}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="usage_limit">Usage Limit (Optional)</Label>
                                <Input
                                    id="usage_limit"
                                    type="number"
                                    value={data.usage_limit}
                                    onChange={(e) => setData('usage_limit', e.target.value)}
                                    placeholder="Leave empty for unlimited"
                                />
                                {errors.usage_limit && <p className="text-sm text-red-500">{errors.usage_limit}</p>}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="starts_at">Starts At (Optional)</Label>
                                    <Input
                                        id="starts_at"
                                        type="date"
                                        value={data.starts_at}
                                        onChange={(e) => setData('starts_at', e.target.value)}
                                    />
                                    {errors.starts_at && <p className="text-sm text-red-500">{errors.starts_at}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="expires_at">Expires At (Optional)</Label>
                                    <Input
                                        id="expires_at"
                                        type="date"
                                        value={data.expires_at}
                                        onChange={(e) => setData('expires_at', e.target.value)}
                                    />
                                    {errors.expires_at && <p className="text-sm text-red-500">{errors.expires_at}</p>}
                                </div>
                            </div>

                            <div className="flex flex-row items-center space-x-3 space-y-0 rounded-md border p-4">
                                <Checkbox
                                    id="is_active"
                                    checked={data.is_active}
                                    onCheckedChange={(checked) => setData('is_active', checked as boolean)}
                                />
                                <div className="space-y-1 leading-none">
                                    <Label htmlFor="is_active">Active</Label>
                                    <p className="text-sm text-muted-foreground">
                                        Check if this promo is currently available for use.
                                    </p>
                                </div>
                            </div>

                            <div className="flex justify-end space-x-2">
                                <Button variant="outline" asChild>
                                    <a href={discountRoutes.index.url()}>Cancel</a>
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    {discount ? 'Update' : 'Create'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
