import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

import { prismaClientFactory } from '@application/database/prisma.client';
import { PrismaLogger } from '@application/database/prisma.logger';

let prismaEventHandlers: Record<string, CallableFunction> = {};

jest.mock('@prisma/adapter-pg', () => ({
    PrismaPg: jest.fn(),
}));

jest.mock('@prisma/client', () => ({
    PrismaClient: jest.fn(() => ({
        $on: jest.fn((event, callback) => {
            prismaEventHandlers[event] = callback;
        }),
    })),
}));

beforeEach(() => {
    jest.clearAllMocks();
    prismaEventHandlers = {};
});

describe('prismaClient', () => {
    const databaseUrl = 'the-database-url';
    const prismaLogger: PrismaLogger = jest.fn();

    test('should create a new PrismaClient instance with the provided database URL', () => {
        // Given - When
        prismaClientFactory(databaseUrl, prismaLogger);

        // Then
        expect(PrismaPg).toHaveBeenCalledWith({ connectionString: databaseUrl });
        expect(PrismaClient).toHaveBeenCalledWith(
            expect.objectContaining({ adapter: jest.mocked(PrismaPg).mock.instances[0] }),
        );
        expect(PrismaClient).toHaveBeenCalledTimes(1);
    });

    test.each(['query', 'info', 'warn', 'error'])(
        'should log information when the <%s> event is emitted',
        (level) => {
            // Given
            const message = 'the-message';
            prismaClientFactory(databaseUrl, prismaLogger);

            // When
            prismaEventHandlers[level]({ message, query: message });

            // Then
            expect(prismaLogger).toHaveBeenCalledWith(level, message);
        },
    );
});
