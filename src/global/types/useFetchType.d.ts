export type useFetchType<T> = {
    data: T | null;
    loading: boolean;
    error: Error | "Cancelled Request" |null ;
    handleCancelRequest: () => void;
}