module.exports = {
    HOST: "ep-calm-mud-a88ykjpb-pooler.eastus2.azure.neon.tech",
    DB: "neondb",
    USER: "neondb_owner",
    PASSWORD: "npg_oTxE23tOKUrv",
    dialect: "postgres",
    pool: {
        max: 5,
        min: 0,
        acquire: 3000,
        idle: 10000
    }
};