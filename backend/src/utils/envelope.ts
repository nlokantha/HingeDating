

export type ApiEnvelope<T>={
    status: "success" | "error";
    data: T | null;
    meta?: Record<string,unknown>;
    errors?: Array<{ code?: string; message: string }>;
}


export function ok<T>(data: T, meta?: Record<string, unknown>): ApiEnvelope<T> {
    return {
        status: "success",
        data,
        meta,
    };
}

export function fail(message: string, code?: string): ApiEnvelope<null> {
    return {
        status: "error",
        data: null,
        errors: [{ code, message }],
    };
}