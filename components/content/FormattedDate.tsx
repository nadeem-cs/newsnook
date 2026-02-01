type FormattedDateProps = {
  date: string | undefined;
  className?: string;
};

export function FormattedDate({ date, className }: FormattedDateProps) {
  if (!date) return null;
  try {
    const d = new Date(date);
    if (Number.isNaN(d.getTime())) return null;
    return (
      <time dateTime={d.toISOString()} className={className}>
        {d.toLocaleDateString(undefined, {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </time>
    );
  } catch {
    return null;
  }
}
