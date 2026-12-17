import { ResearchAppPage } from "../page_objects/researchApp";

declare module "nightwatch" {
  export interface NightwatchCustomPageObjects {
    researchApp(): ResearchAppPage;
  }
}
