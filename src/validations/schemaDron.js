import Joi from "joi";

const schemaLectura = Joi.object({
  id: Joi.string().required().min(6).messages({
    "string.empty": "El campo id debe ser alfanumerico",
    "any.required": "El campo id es obligatorio",
    "string.min": "El campo debe contener minimo 6 caracteres",
  }),
  latitud: Joi.number().required().messages({
    "any.required": "El campo latitud es obligatorio",
  }),
  longitud: Joi.number().required().messages({
    "any.required": "El campo longitud es obligatorio",
  }),
  altura: Joi.number().min(0).messages({
    "any.required": "El campo altura es obligatorio",
    "string.min": "El campo altura debe ser mayor o igual a 0",
  }),
});

export default schemaLectura;