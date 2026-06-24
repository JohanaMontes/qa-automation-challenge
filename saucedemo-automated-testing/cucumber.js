module.exports = {
    default: {
        paths: [
            'features/**/*.feature',
        ],

        requireModule: [
            'ts-node/register',
        ],

        require: [
            'features/support/**/*.ts',
            'features/step-definitions/**/*.ts',
        ],

        format: [
            '@serenity-js/cucumber',
        ],

        formatOptions: {
            specDirectory: './features',
        },
    },
};