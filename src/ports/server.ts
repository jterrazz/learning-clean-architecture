import type { RequestListener } from 'node:http';

export interface Server {
    start: (port: number) => Promise<void>;
    callback: () => RequestListener;
}
