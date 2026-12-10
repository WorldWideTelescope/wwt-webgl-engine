import { EnhancedPageObject, EnhancedSectionInstance, PageObjectModel } from "nightwatch";

import {
  escapeRegExp,
  parseXMLFromUrl
} from "../utils";

const researchAppProps = {
  title: "WorldWide Telescope",
  builtinUrl: "https://web.wwtassets.org/engine/assets/builtin-image-sets.wtml",
  hipsUrl: "http://www.worldwidetelescope.org/wwtweb/catalog.aspx?W=hips",
} as const;

const researchAppCommands = {
  waitForReady(this: EnhancedPageObject): EnhancedPageObject {
    return this
      .waitForElementVisible("@app")
      .waitForElementVisible("@wwtComponent");
  },

  async backgroundCount(this: PageObjectModel): Promise<number> {
    const docHandler = (doc: Document): number => {
      const items = [...doc.querySelectorAll("ImageSet")];
      return items
        .map(item => item.attributes)
        // @ts-expect-error These fields will exist on the attributes
        .filter(attr => attr.FileType.nodeValue != 'tsv' && attr.DataSetType.nodeValue == 'Sky')
        .length;
    };
    const props = this.props as typeof researchAppProps;
    const hipsProm = parseXMLFromUrl(props.builtinUrl).then(docHandler);
    const builtinProm = parseXMLFromUrl(props.hipsUrl).then(docHandler);
    return Promise.all([hipsProm, builtinProm]).then(values => {
      const reducer = (prev: number, curr: number): number => prev + curr;
      return values.reduce(reducer);
    });
  },

  async hipsCount(this: PageObjectModel): Promise<number> {
    const props = this.props as typeof researchAppProps;
    return parseXMLFromUrl(props.hipsUrl)
      .then(doc => {
        const items = [...doc.querySelectorAll("ImageSet")];
        // @ts-expect-error `item.attributes` will have `FileType`
        return items.filter(item => item.attributes.FileType.nodeValue == 'tsv').length;
      });
  }
};

const researchAppElements = {
  app: {
    selector: "#app"
  },
  wwtComponent: {
    selector: ".wwt"
  },
  displayPanel: {
    selector: "#display-panel"
  },
  controls: {
    selector: "#controls"
  },
  tools: {
    selector: "#tools"
  },
  toolMenu: {
    selector: ".tool-menu"
  },
  backgroundButton: {
    selector: ".tool-menu > li > a > .fa-mountain"
  },
  imageryButton: {
    selector: ".tool-menu > li > a > .fa-image"
  },
  catalogButton: {
    selector: ".tool-menu > li > a > .fa-map-location-dot"
  },
  loadWtmlButton: {
    selector: ".tool-menu > li > a > .fa-photo-film"
  },
  notification: {
    selector: ".vue-notification-wrapper"
  }
};

const displayPanel = {
  selector: "#display-panel",
  commands: {},
  sections: {},
  elements: {
    coordinateDisplay: "#overlays > p",
    catalogsContainer: "#  ",
    catalogsHeader: "#spreadsheets-container .display-section-header",
    sourcesContainer: "#sources-container",
    sourcesHeader: "#sources-container .display-section-header",
    // We need to specify the catalog container id
    // in case other Vue components use the inner selectors
    // i.e., the source components have a similar structure
    // with some of the same IDs
    catalogItem: "#spreadsheets-container #root-container",
    catalogMainContainer: "#spreadsheets-container #main-container",
    catalogDetailContainer: "#spreadsheets-container .detail-container",
    catalogTitle: "#spreadsheets-container #name-label",
    catalogVisibilityButton: "#spreadsheets-container .fa-eye",
    catalogDeleteButton: "#spreadsheets-container .fa-xmark",
    imageryItem: "#imagery-container #root-container",
    imageryMainContainer: "#imagery-container #main-container",
    imageryDetailContainer: "#imagery-container .detail-container",
    imageryTitle: "#imagery-container #name-label",
    imageryGotoButton: "#imagery-container .fa-location-dot",
    imageryVisibilityButton: "#imagery-container .fa-eye",
    imageryDeleteButton: "#imagery-container .fa-xmark",
  },
  props: {
    initialCoordinateText: "17:45:35 -28:53:59",
    phatLayerCoordinates: "00:45:12 +41:45:02", // Both are at the same position
  },
};

const controls = {
  commands: {},
  sections: {},
  elements: {
    controlItem: "#controls > li",
    toolChooser: "li .fa-sliders",
    zoomIn: "li .fa-magnifying-glass-plus",
    zoomOut: "li .fa-magnifying-glass-minus",
    fullScreen: "li .fa-expand",
  },
  props: {
    controlItemCount: 4
  },
};

const firstCatalogName = "The DENIS database (DENIS Consortium, 2005) (denis)";
const tools = {
  commands: {},
  sections: {},
  elements: {
    backgroundSelectionContainer: {
      selector: "#bg-select-container"
    },
    backgroundSelectionTitle: {
      selector: "#bg-select-title"
    },
    selectedBackgroundText: {
      selector: ".vs__selected div"
    },
    backgroundSelectionToggle: {
      selector: ".vs__dropdown-toggle"
    },
    backgroundDropdown: {
      selector: ".vs__dropdown-menu"
    },
    backgroundDropdownOption: {
      selector: ".vs__dropdown-option"
    },
    backgroundDropdownOptionName: {
      selector: ".vs__dropdown-option > div > h4"
    },
    backgroundDropdownOptionDescription: {
      selector: ".vs__dropdown-option > div > p"
    },
    catalogSelectionContainer: {
      selector: "#catalog-select-container-tool"
    },
    catalogSelectionTitle: {
      selector: "#catalog-select-container-tool .item-select-title"
    },
    catalogSelectionToggle: {
      selector: ".vs__dropdown-toggle"
    },
    catalogDropdown: {
      selector: ".vs__dropdown-menu"
    },
    catalogDropdownOption: {
      selector: ".vs__dropdown-option"
    },
    catalogDropdownOptionName: {
      selector: ".vs__dropdown-option > div > h4"
    },
    catalogDropdownOptionDescription: {
      selector: ".vs__dropdown-option > div > p"
    },
    loadWtmlContainer: {
      selector: ".load-collection-container"
    },
    wtmlUrlInput: {
      selector: ".load-collection-container .load-collection-row > input"
    },
    imagerySelectionToggle: {
      selector: ".vs__dropdown-toggle"
    },
    imageryDropdown: {
      selector: ".vs__dropdown-menu"
    },
    imageryDropdownOption: {
      selector: ".vs__dropdown-option"
    },
    imageryDropdownOptionName: {
      selector: ".vs__dropdown-option > div > h4"
    },
  },
  props: {
    firstBackgroundName: "Digitized Sky Survey (Color)",
    firstBackgroundDescription: "Copyright DSS Consortium. These data are from the DSS2 survey.",
    firstCatalogName: firstCatalogName,
    firstCatalogRegex: new RegExp(`${escapeRegExp(firstCatalogName)}(\\s+)?`),
    phatWtmlUrl: "http://data1.wwtassets.org/packages/2021/09_phat_fits/index.wtml",
    phatImageryCount: 2,
    phatLayerNames: ["PHAT-f475w", "PHAT-f814w"],
  }
}

const researchAppSections = {
  displayPanel,
  controls: {
    selector: "#controls",
    ...controls
  },
  tools: {
    selector: "#tools",
    ...tools,
  }
} as const;

const researchAppPage = {
  url: "http://localhost:8080",
  commands: [researchAppCommands],
  props: researchAppProps,
  elements: researchAppElements,
  sections: researchAppSections,
} satisfies PageObjectModel;

export default researchAppPage;

type ResearchAppCommands = typeof researchAppCommands;
type ResearchAppElements = typeof researchAppElements;
export type ResearchAppSections = Readonly<{
  [key in Section]: EnhancedSectionInstance<SectionInfo<key>>
}>;

export type ResearchAppPage = EnhancedPageObject<
  ResearchAppCommands,
  ResearchAppElements,
  ResearchAppSections> &
{ props: typeof researchAppProps };

type Section = keyof typeof researchAppSections;
type SectionInfo<T extends Section> = typeof researchAppSections[T];

