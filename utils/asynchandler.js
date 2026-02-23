const asyncHandler = (reqHandler) => async(req, res, next) => {
        try {
            return await reqHandler(req, res, next);
        } catch (error) {
            return next(error);
        }
    };
    
export default asyncHandler;