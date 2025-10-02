const erroresServidor = (error, req, res, next) =>{
    console.log('Error servidor');
    res.status(500).json({
        success: false,
        message:'Error interno en el servidor'
    });
};

module.exports = {
    erroresServidor
}