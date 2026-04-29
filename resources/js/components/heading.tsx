export default function Heading({
    title,
    description,
    variant = 'default',
}: {
    title: string;
    description?: string;
    variant?: 'default' | 'small';
}) {
    return (
        <header className={variant === 'small' ? '' : 'mb-10 space-y-1'}>
            <h2
                className={
                    variant === 'small'
                        ? 'mb-0.5 text-lg font-medium'
                        : 'text-3xl font-bold tracking-tight text-foreground/90'
                }
            >
                {title}
            </h2>
            {description && (
                <p className="text-base text-muted-foreground">{description}</p>
            )}
        </header>
    );
}
