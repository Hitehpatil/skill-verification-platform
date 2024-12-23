
const validate = (schema) => async (req, res, next) => {
  try {
    const parsedBody = await schema.parseAsync(req.body);
    req.body = parsedBody;
    next();
  } catch (errorMiddleware) {
    const status = 420;
    const message = "Fill the input properly";
    // const extraDetails = errorMiddleware.errors ? errorMiddleware.errors[0].message : "Unknown error";
    const error = {
      status,
      message,
      // extraDetails,
    };
    console.log(error);
    res.status(400).json(error);
  }
};
module.exports = validate;