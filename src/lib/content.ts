import pagesData from "@/content/pages.json";
import stayData from "@/content/stay.json";
import type { Pages, Stay } from "@/data/types";

// Page text and the Stay page, edited in the admin (/admin).
export const pages = pagesData as Pages;
export const stay = stayData as Stay;
