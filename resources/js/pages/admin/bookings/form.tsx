import { Head, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Booking, BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import { FormEventHandler } from 'react';
import bookingRoutes from '@/routes/bookings';
import { format } from 'date-fns';

interface Props {
    booking: Booking;
}

export default function Form({ booking }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        status: booking.status,
        notes: booking.notes || '',
    });

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Bookings', href: bookingRoutes.index.url() },
        { title: 'Manage Booking', href: '#' },
    ];

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        put(bookingRoutes.update.url(booking.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manage Booking" />

            <div className="mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6 pb-10">
                <div className="md:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Booking Status</CardTitle>
                            <CardDescription>
                                Update the status and internal notes for this reservation.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="status">Status</Label>
                                    <Select
                                        value={data.status}
                                        onValueChange={(value) => setData('status', value as any)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="pending">Pending</SelectItem>
                                            <SelectItem value="confirmed">Confirmed</SelectItem>
                                            <SelectItem value="completed">Completed</SelectItem>
                                            <SelectItem value="cancelled">Cancelled</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.status && <p className="text-sm text-red-500">{errors.status}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="notes">Internal Notes</Label>
                                    <Textarea
                                        id="notes"
                                        value={data.notes}
                                        onChange={(e) => setData('notes', e.target.value)}
                                        rows={6}
                                        placeholder="Add any internal notes here..."
                                    />
                                    {errors.notes && <p className="text-sm text-red-500">{errors.notes}</p>}
                                </div>

                                <div className="flex justify-end space-x-2">
                                    <Button variant="outline" asChild>
                                        <a href={bookingRoutes.index.url()}>Back to List</a>
                                    </Button>
                                    <Button type="submit" disabled={processing}>
                                        Update Booking
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Customer Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label className="text-muted-foreground">Name</Label>
                                <p className="font-medium">{booking.user?.name}</p>
                            </div>
                            <div>
                                <Label className="text-muted-foreground">Email</Label>
                                <p className="font-medium">{booking.user?.email}</p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Reservation Info</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label className="text-muted-foreground">Package</Label>
                                <p className="font-medium text-primary">{booking.package?.label}</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label className="text-muted-foreground">Date</Label>
                                    <p className="font-medium">{format(new Date(booking.booking_date), 'dd MMM yyyy')}</p>
                                </div>
                                <div>
                                    <Label className="text-muted-foreground">Time</Label>
                                    <p className="font-medium">{booking.booking_time}</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label className="text-muted-foreground">Persons</Label>
                                    <p className="font-medium">{booking.num_persons}</p>
                                </div>
                                <div>
                                    <Label className="text-muted-foreground">Total Price</Label>
                                    <p className="font-medium">
                                        {new Intl.NumberFormat('id-ID', {
                                            style: 'currency',
                                            currency: 'IDR',
                                        }).format(parseFloat(booking.total_price))}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
