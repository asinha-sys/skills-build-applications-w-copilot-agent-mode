export const config = {
    environment: process.env.NODE_ENV || 'development',
    port: process.env.PORT || 8000,
    mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db',
    codespaceName: process.env.CODESPACE_NAME,
    baseUrl: process.env.CODESPACE_NAME
        ? `https://${process.env.CODESPACE_NAME}-8000.app.github.dev`
        : `http://localhost:${process.env.PORT || 8000}`,
};
export default config;
//# sourceMappingURL=env.js.map