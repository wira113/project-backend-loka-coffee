import { Head, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Seat, BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { FormEventHandler } from 'react';
import seatRoutes from '@/routes/seats';

interface Props {
    seat: Seat | null;
}

export default function Form({ seat }: Props) {
    const { data, setData, post, put, processing, errors } = useForm({
        code: seat?.code || '',
        row: seat?.row || '',
        number: seat?.number || 0,
        section: seat?.section || '',
        is_active: seat?.is_active ?? true,
    });

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Seats', href: seatRoutes.index.url() },
        { title: seat ? 'Edit Seat' : 'Add Seat', href: '#' },
    ];

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        if (seat) {
            put(seatRoutes.update.url(seat.id));
        } else {
            post(seatRoutes.store.url());
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={seat ? 'Edit Seat' : 'Add Seat'} />

            <div className="mx-auto max-w-2xl pb-10">
                <Card>
                    <CardHeader>
                        <CardTitle>{seat ? 'Edit Seat' : 'Add Seat'}</CardTitle>
                        <CardDescription>
                            {seat ? 'Update the details for this seat/table.' : 'Fill in the details for the new seat/table.'}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="code">Code</Label>
                                <Input
                                    id="code"
                                    value={data.code}
                                    onChange={(e) => setData('code', e.target.value)}
                                    placeholder="e.g. T-1"
                                    required
                                />
                                {errors.code && <p className="text-sm text-red-500">{errors.code}</p>}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="row">Row</Label>
                                    <Input
                                        id="row"
                                        value={data.row}
                                        onChange={(e) => setData('row', e.target.value)}
                                        placeholder="e.g. A"
                                        required
                                    />
                                    {errors.row && <p className="text-sm text-red-500">{errors.row}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="number">Number</Label>
                                    <Input
                                        id="number"
                                        type="number"
                                        value={data.number}
                                        onChange={(e) => setData('number', parseInt(e.target.value))}
                                        required
                                    />
                                    {errors.number && <p className="text-sm text-red-500">{errors.number}</p>}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="section">Section (Optional)</Label>
                                <Input
                                    id="section"
                                    value={data.section}
                                    onChange={(e) => setData('section', e.target.value)}
                                    placeholder="e.g. Indoor, Outdoor"
                                />
                                {errors.section && <p className="text-sm text-red-500">{errors.section}</p>}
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
                                        Check if this seat is available for use.
                                    </p>
                                </div>
                            </div>

                            <div className="flex justify-end space-x-2">
                                <Button variant="outline" asChild>
                                    <a href={seatRoutes.index.url()}>Cancel</a>
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    {seat ? 'Update' : 'Create'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
