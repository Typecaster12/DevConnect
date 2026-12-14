import express from 'express';
import { authMiddleWare } from '../middleware/authMiddleware.js';
import { likePost } from '../controllers/like.controller.js';
import { validateRequest } from '../middleware/reqValidators/reqValidate.js';
import { mongoIdParamsSchema } from '../validators/user.validator.js';

const likeRouter = express.Router();

likeRouter.use(authMiddleWare);

//endpoint address;
//handle both, like + unLike logic
likeRouter.post(
    "/:id/like",
    validateRequest(mongoIdParamsSchema, "params"), //as id came from "req.params,id"
    likePost
)

export default likeRouter;