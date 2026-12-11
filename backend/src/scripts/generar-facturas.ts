
import conexion from "../../base-datos/conexion";
import { ICliente } from "../../base-datos/interfaces/clientes.interace";
import { IProductos } from "../../base-datos/interfaces/productos.interface";
import { crearFactura } from "../servicios/facturas/crear-factura.service"
import { CrearFacturaDTO } from "../../src/DTO/crear-factura.dto";
import { NumeroAleatorio, SeleccionarAleatorio } from "../auxiliares/numero_aleatorio";

async function GenerarHistoricoFacturas() {

    const InfoClientes: ICliente[] = await conexion
        .from<ICliente>("clientes")
        .select("*");

    const InfoProductos: IProductos[] = await conexion
        .from<IProductos>("productos")
        .select("*");

    const InfoUsuarios = await conexion
        .from("usuarios")
        .select("*");

    if (!InfoClientes.length || !InfoProductos.length || !InfoUsuarios.length) {
        throw new Error("No existen suficientes registros para generar facturas");
    }

    const MetodosPago = ["Efectivo", "Tarjeta", "Transferencia"];

    let exitosas = 0;
    let fallidas = 0;

    for (let i = 0; i < 5; i++) {

        const Cliente = SeleccionarAleatorio(InfoClientes);
        const Usuario = SeleccionarAleatorio(InfoUsuarios);

        // Seleccionar productos sin repetir
        const CantidadProductos = NumeroAleatorio(
            1,
            Math.min(5, InfoProductos.length)
        );

        const ProductosDisponibles = [...InfoProductos];
        const ProductosFactura = [];

        for (let j = 0; j < CantidadProductos; j++) {

            const indice = NumeroAleatorio(0, ProductosDisponibles.length - 1);
            const Producto = ProductosDisponibles.splice(indice, 1)[0];

            ProductosFactura.push({
                id_producto: Producto.id_producto ?? 0,
                nombre_producto: Producto.nombre,
                cantidad: NumeroAleatorio(1, 5),
                precio_unitario: Producto.precio,
                costo_unitario: Producto.costo
            });
        }

        const DatosFactura: CrearFacturaDTO = {
            id_usuario: Usuario.id_usuario,
            metodo_pago: SeleccionarAleatorio(MetodosPago),
            Impuesto: 0.15,
            Descuento: NumeroAleatorio(0, 10),
            id_cliente: Cliente.id_cliente ?? 0,
            productos: ProductosFactura
        };

        try {
            const resultado = await crearFactura(DatosFactura, Usuario.id_usuario, Usuario.rol);

            if (resultado.status === 200) {
                exitosas++;
                console.log(`Factura ${i + 1} creada correctamente. ID: ${resultado.Datos}`);
            } else {
                fallidas++;
                console.log(`Factura ${i + 1} no creada: ${resultado.message}`);
            }

        } catch (error) {
            fallidas++;
            console.error(`Error al generar factura ${i + 1}:`, error);
        }
    }

    console.log("--------------------------------");
    console.log("RESUMEN DE GENERACIÓN");
    console.log(`Facturas exitosas: ${exitosas}`);
    console.log(`Facturas fallidas: ${fallidas}`);
    console.log("--------------------------------");
}

GenerarHistoricoFacturas();
