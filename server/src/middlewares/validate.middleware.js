export const validate = (schema, source = "body") => {
  return (req, res, next) => {
    // If schema is a container object with { body, params, query }
    if (schema && (schema.body || schema.params || schema.query)) {
      for (const key of ["params", "query", "body"]) {
        if (schema[key]) {
          const { error, value } = schema[key].validate(req[key], {
            abortEarly: false,
            stripUnknown: true,
          });

          if (error) {
            const cleanMsg = error.details[0].message.replace(/['"]/g, "");
            return res.status(400).json({
              message: cleanMsg,
              errors: error.details.map((d) => d.message.replace(/['"]/g, "")),
            });
          }

          if (req[key] && typeof req[key] === "object") {
            Object.keys(req[key]).forEach((k) => delete req[key][k]);
            Object.assign(req[key], value);
          } else {
            req[key] = value;
          }
        }
      }
      return next();
    }

    // Direct single schema
    const { error, value } = schema.validate(req[source], {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const cleanMsg = error.details[0].message.replace(/['"]/g, "");
      return res.status(400).json({
        message: cleanMsg,
        errors: error.details.map((d) => d.message.replace(/['"]/g, "")),
      });
    }

    if (req[source] && typeof req[source] === "object") {
      Object.keys(req[source]).forEach((k) => delete req[source][k]);
      Object.assign(req[source], value);
    } else {
      req[source] = value;
    }

    return next();
  };
};
