import { Router, type IRouter } from "express";
import healthRouter from "./health";
import adsRouter from "./ads";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/ads", adsRouter);

export default router;
