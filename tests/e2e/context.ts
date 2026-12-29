import { databaseContextFactory } from '@tests/e2e/database.context';
import { requestContextFactory } from '@tests/e2e/request.context';

import { Database } from '@ports/database';

export class TestContext {
    private static requestInstance: ReturnType<typeof requestContextFactory>;
    private static databaseInstance: Database;

    // Unique instance of database
    public static database(): Database {
        if (!TestContext.databaseInstance) {
            TestContext.databaseInstance = databaseContextFactory();
        }

        return TestContext.databaseInstance;
    }

    // Unique instance of request
    public static request(): ReturnType<typeof requestContextFactory> {
        if (!TestContext.requestInstance) {
            TestContext.requestInstance = requestContextFactory();
        }

        return TestContext.requestInstance;
    }
}
