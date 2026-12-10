const { parseArgs } = require("node:util");

import type { NightwatchOptions } from "nightwatch";

const useLocalTunnel = process.env.BROWSERSTACK_LOCAL === "true";
const headless = process.env.HEADLESS === "true";

// NightwatchOptions doesn't know about plugin-specific settings
interface BrowserStackPluginOptions {
  browserstackLocal?: boolean;
  browserstackLocalOptions?: Record<string, unknown>;
  test_observability?: {
    enabled: boolean;
    user?: string;
    key?: string;
    projectName?: string;
    buildName?: string;
    buildTag?: string[];
  };
}

type Config = NightwatchOptions & {
  "@nightwatch/browserstack"?: BrowserStackPluginOptions;
};

const { values } = parseArgs({
  options: {
    env: {
      type: "string",
      short: "e",
      multiple: true,
    }
  },
  strict: false,
});

const environments = values.env;
const isBrowserStackRun = 
  (environments && environments.length > 0) ?
    environments.some((env: string) => env.startsWith("browserstack")) :
    process.env.NW_BROWSERSTACK_RUN === "true";
process.env.NW_BROWSERSTACK_RUN = String(isBrowserStackRun);

const localDirectory = __dirname;

const config: Config = {
  src_folders: [`${localDirectory}/research_app`],
  page_objects_path: [`${localDirectory}/page_objects`],
  custom_commands_path: [],
  custom_assertions_path: [],
  tsconfig_path: "tsconfig.json",
  
  plugins: isBrowserStackRun ? ["@nightwatch/browserstack"] : [],

  "@nightwatch/browserstack": {
    browserstackLocal: useLocalTunnel,
    test_observability: {
      enabled: isBrowserStackRun,
      user: process.env.BROWSERSTACK_USERNAME,
      key: process.env.BROWSERSTACK_ACCESS_KEY,
      projectName: "WWT WebGL engine",
      buildName: "WWT WebGL engine", // TODO
    },
  },

  test_settings: {
    default: {
      launch_url: "http://localhost:8080",
      disable_error_log: false,
      screenshots: {
        enabled: false,
        path: "screens",
        on_failure: true,
      },
    },

    // Local browsers
    chrome: {
      desiredCapabilities: {
        browserName: "chrome",
        "goog:chromeOptions": {
          args: headless ? ["--headless=new", "--window-size=1366,768"] : [],
        },
      },
      webdriver: {
        start_process: true,
      },
    },

    // Chrome mobile emulator
    "chrome.mobile": {
      extends: "chrome",
      desiredCapabilities: {
      "goog:chromeOptions": {
        mobileEmulation: {
          deviceName: "Pixel 7",
        },
      }
      }
    },

    firefox: {
      desiredCapabilities: {
        browserName: "firefox",
        "moz:firefoxOptions": {
          args: headless ? ["--headless"] : [],
        },
      },
    },

    safari: {
      desiredCapabilities: {
        browserName: "safari",
      },
    },

    edge: {
      desiredCapabilities: {
        browserName: "edge",
      },
    },

    // BrowserStack

    // Base environment
    browserstack: {
      selenium: {
        host: "hub.browserstack.com",
        port: 443,
      },
      desiredCapabilities: {
        "bstack:options": {
          userName: process.env.BROWSERSTACK_USERNAME,
          accessKey: process.env.BROWSERSTACK_ACCESS_KEY,
          projectName: "WWT WebGL engine",
          buildName: "WWT WebGL engine",  // TODO
          local: useLocalTunnel,
          debug: true,
          networkLogs: true,
          consoleLogs: "errors",
        },
      },
      webdriver: {
        start_process: false,
        keep_alive: true,
        timeout_options: {
          timeout: 60_000,
          retry_attempts: 3,
        }
      },
    },

    "browserstack.chrome": {
      extends: "browserstack",
      desiredCapabilities: {
        browserName: "chrome",
        "bstack:options": {
          os: "Windows",
          osVersion: "11",
          browserVersion: "latest",
        }
      },
    },

    "browserstack.firefox": {
      extends: "browserstack",
      desiredCapabilities: {
        browserName: "firefox",
        "bstack:options": {
          os: "Windows",
          osVersion: "11",
          browserVersion: "latest",
        }
      },
    },

    "browserstack.edge": {
      extends: "browserstack",
      desiredCapabilities: {
        browserName: "edge",
        "bstack:options": {
          os: "Windows",
          osVersion: "11",
          browserVersion: "latest",
        }
      },
    },

    "browserstack.safari": {
      extends: "browserstack",
      desiredCapabilities: {
        browserName: "safari",
        "bstack:options": {
          os: "OS X",
          osVersion: "Sonoma",
          browserVersion: "latest",
        }
      },
    },

    // BrowserStack mobile devices
    "browserstack.android": {
      extends: "browserstack",
      desiredCapabilities: {
        browserName: "chrome",
        "bstack:options": {
          os: "Samsung Galaxy S23",
          osVersion: "13.0",
          realMobile: "true",
        }
      },
    },

    "browserstack.ios": {
      extends: "browserstack",
      desiredCapabilities: {
        browserName: "safari",
        "bstack:options": {
          os: "iPhone 15",
          osVersion: "17",
          realMobile: "true",
        }
      },
    },

  },
};

module.exports = config;
