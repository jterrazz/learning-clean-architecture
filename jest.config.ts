import { pathsToModuleNameMapper } from 'ts-jest';

import tsconfig from './tsconfig.json' with { type: 'json' };

const configuration = {
    globalSetup: '<rootDir>/tests/configuration/global-setup.ts',
    globalTeardown: '<rootDir>/tests/configuration/global-teardown.ts',
    moduleNameMapper: pathsToModuleNameMapper(tsconfig.compilerOptions.paths, {
        prefix: '<rootDir>/',
    }),
    testMatch: ['<rootDir>/(src|tests)/**/?(*.)+(spec|test).ts?(x)'],
    transformIgnorePatterns: ['/node_modules/(?!(config|typed-inject)/)'],
    transform: {
        '^.+\\.(?:[tj]sx?|mjs)$': '@swc/jest',
    },
};

export default configuration;
