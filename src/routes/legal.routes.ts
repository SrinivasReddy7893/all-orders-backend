import path from "path";
import express, { Router } from "express";
import { renderPage } from "../legal/layout";
import { LEGAL_PAGES } from "../legal/pages";

const legalRouter = Router();

// The brand fonts, served by us so reading a policy contacts no third party.
legalRouter.use("/fonts", express.static(path.resolve(process.cwd(), "assets/fonts"), { maxAge: "30d" }));

for (const page of LEGAL_PAGES) {
  legalRouter.get(`/${page.slug}`, (_req, res) => {
    res.type("html").send(renderPage(page, LEGAL_PAGES));
  });
}

export default legalRouter;
