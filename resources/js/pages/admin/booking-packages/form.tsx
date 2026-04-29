import { Head, useForm } from '@inertiajs/react';
import { Save, X, Info, Users, Clock, Banknote, Star, Power } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { BookingPackage, BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import bookingPackageRoutes from '@/routes/booking-packages';
import InputError from '@/components/input-error';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface Props {
    bookingPackage: BookingPackage | null;
}

export default function Form({ bookingPackage }: Props) {
    const isEditing = !!bookingPackage;
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Booking Packages', href: bookingPackageRoutes.index.url() },
        { title: isEditing ? 'Edit Package' : 'Create Package', href: '#' },
    ];

    const { data, setData, post: submit, put, processing, errors } = useForm({
        name: bookingPackage?.name || '',
        label: bookingPackage?.label || '',
        description: bookingPackage?.description || '',
        duration_hour: bookingPackage?.duration_hour || '0',
        min_person: bookingPackage?.min_person || 1,
        max_person: bookingPackage?.max_person || 10,
        max_capacity: bookingPackage?.max_capacity || 10,
        price_per_pax: bookingPackage?.price_per_pax || '0',
        is_popular: bookingPackage?.is_popular ?? false,
        is_active: bookingPackage?.is_active ?? true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isEditing) {
            put(bookingPackageRoutes.update.url(bookingPackage.id));
        } else {
            submit(bookingPackageRoutes.store.url());
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={isEditing ? 'Edit Package' : 'Create Package'} />

            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">
                        {isEditing ? 'Edit Strategy' : 'New Offering'}
                    </h2>
                    <p className="text-muted-foreground text-sm">
                        {isEditing ? 'Refine your booking package details.' : 'Define a new experience for your customers.'}
                    </p>
                </div>
                <div className="flex items-center space-x-2">
                    <Button variant="outline" onClick={() => window.history.back()}>
                        <X className="mr-2 h-4 w-4" /> Cancel
                    </Button>
                    <Button onClick={handleSubmit} disabled={processing}>
                        <Save className="mr-2 h-4 w-4" /> {isEditing ? 'Update Package' : 'Save Package'}
                    </Button>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <Info className="mr-2 h-4 w-4 text-primary" /> Basic Information
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Package Name</Label>
                                    <Input
                                        id="name"
                                        value={data.name}
                                        onChange={e => setData('name', e.target.value)}
                                        placeholder="e.g. Coffee 101"
                                    />
                                    <InputError message={errors.name} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="label">Display Label</Label>
                                    <Input
                                        id="label"
                                        value={data.label}
                                        onChange={e => setData('label', e.target.value)}
                                        placeholder="e.g. Popular, New, Limited"
                                    />
                                    <InputError message={errors.label} />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description">Package Perks (Bullet points)</Label>
                                <Textarea
                                    id="description"
                                    value={data.description}
                                    onChange={e => setData('description', e.target.value)}
                                    placeholder="• Perk 1&#10;• Perk 2"
                                    rows={5}
                                />
                                <CardDescription className="text-xs italic">Use • or * for list formatting if your frontend supports it.</CardDescription>
                                <InputError message={errors.description} />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <Users className="mr-2 h-4 w-4 text-primary" /> Capacity & Groups
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                            <div className="space-y-2">
                                <Label htmlFor="min_person">Min Persons</Label>
                                <Input
                                    id="min_person"
                                    type="number"
                                    value={data.min_person}
                                    onChange={e => setData('min_person', parseInt(e.target.value))}
                                />
                                <InputError message={errors.min_person} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="max_person">Max Persons</Label>
                                <Input
                                    id="max_person"
                                    type="number"
                                    value={data.max_person}
                                    onChange={e => setData('max_person', parseInt(e.target.value))}
                                />
                                <InputError message={errors.max_person} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="max_capacity">Absolute Limit</Label>
                                <Input
                                    id="max_capacity"
                                    type="number"
                                    value={data.max_capacity}
                                    onChange={e => setData('max_capacity', parseInt(e.target.value))}
                                />
                                <InputError message={errors.max_capacity} />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <Banknote className="mr-2 h-4 w-4 text-primary" /> Pricing & Time
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="price_per_pax">Price/Pax (IDR)</Label>
                                <div className="relative">
                                    <span className="absolute left-3 top-3 text-sm text-muted-foreground font-medium">Rp</span>
                                    <Input
                                        id="price_per_pax"
                                        type="number"
                                        className="pl-10 font-mono"
                                        value={data.price_per_pax}
                                        onChange={e => setData('price_per_pax', e.target.value)}
                                    />
                                </div>
                                <InputError message={errors.price_per_pax} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="duration_hour" className="flex items-center">
                                    <Clock className="mr-2 h-4 w-4 opacity-70" /> Duration (Hours)
                                </Label>
                                <Input
                                    id="duration_hour"
                                    type="number"
                                    step="0.5"
                                    value={data.duration_hour}
                                    onChange={e => setData('duration_hour', e.target.value)}
                                />
                                <CardDescription className="text-xs">Set to 0 if duration is flexible.</CardDescription>
                                <InputError message={errors.duration_hour} />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center text-sm font-semibold uppercase tracking-wider text-muted-foreground"> Visibility & Status </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label className="flex items-center">
                                        <Star className="mr-2 h-4 w-4 text-yellow-600" /> Populer
                                    </Label>
                                    <CardDescription className="text-xs">Mark this package with a badge.</CardDescription>
                                </div>
                                <Switch
                                    checked={data.is_popular}
                                    onCheckedChange={checked => setData('is_popular', checked)}
                                />
                            </div>
                            
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label className="flex items-center">
                                        <Power className="mr-2 h-4 w-4 text-green-600" /> Active
                                    </Label>
                                    <CardDescription className="text-xs">Show this package to customers.</CardDescription>
                                </div>
                                <Switch
                                    checked={data.is_active}
                                    onCheckedChange={checked => setData('is_active', checked)}
                                />
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </form>
        </AppLayout>
    );
}
