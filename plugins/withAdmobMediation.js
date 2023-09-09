const { withAppBuildGradle, withProjectBuildGradle } = require("@expo/config-plugins");

module.exports = function withAdmobMediation(config) {
    return withAppBuildGradle(config, (config) => {
        config.modResults.contents += `
dependencies {
    implementation('com.google.ads.mediation:inmobi:10.5.7.0')
}
        `;
        return config;
    });
};