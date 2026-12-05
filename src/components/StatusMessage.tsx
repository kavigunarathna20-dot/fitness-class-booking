interface StatusMessageProps {
    message: string;
}

export default function StatusMessage({ message }: StatusMessageProps) {
    return <p role="status">{message}</p>;
}