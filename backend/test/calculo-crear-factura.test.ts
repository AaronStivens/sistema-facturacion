import conexion from "../base-datos/conexion";
import { crearFactura } from "../src/servicios/facturas/crear-factura.service";

jest.mock("../base-datos/conexion", () => ({
    __esModule: true,
    default: {
        from: jest.fn()
    }
}));

jest.mock("../src/auxiliares/numero_factura", () => ({
    generarNumeroFactura: jest.fn().mockResolvedValue("FAC-0001")
}));

jest.mock("../src/auxiliares/fecha_aleatoria", () => ({
    GenerarFechaAleatoria: jest.fn().mockReturnValue("2026-01-01")
}));

jest.mock("../src/auxiliares/movimiento-producto", () => ({
    movimientoProducto: jest.fn().mockResolvedValue(undefined)
}));

const mockConexion = conexion as unknown as {
  from: jest.Mock;
};

describe("Pruebas de cálculo en facturación", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("Calcular el total de la factura", async () => {
    const cliente = {
      id_cliente: 1,
      nombre: "Carlos",
      identificacion: "0801199901234",
      telefono: "99999999",
      correo: "carlos@correo.com",
      direccion: "Honduras",
    };

    const insertarFactura = jest.fn().mockResolvedValue([10]);
    const insertarDetalle = jest.fn().mockResolvedValue([1]);

    const consultaCliente = {
      where: jest.fn().mockReturnThis(),
      select: jest.fn().mockReturnThis(),
      first: jest.fn().mockResolvedValue(cliente),
    };

    mockConexion.from.mockImplementation((tabla: string) => {
      if (tabla === "clientes") {
        return consultaCliente;
      }

      if (tabla === "ventas") {
        return {
          insert: insertarFactura,
        };
      }

      if (tabla === "detalle_venta") {
        return {
          insert: insertarDetalle,
        };
      }
    });

    const body = {
      id_cliente: 1,
      id_usuario: 1,
      Descuento: 10,
      Impuesto: 0.15,
      metodo_pago: "efectivo",
      productos: [
        {
          id_producto: 1,
          nombre_producto: "Teclado",
          cantidad: 2,
          precio_unitario: 100,
          costo_unitario: 70,
        },
        {
          id_producto: 2,
          nombre_producto: "Mouse",
          cantidad: 1,
          precio_unitario: 50,
          costo_unitario: 30,
        },
      ],
    };

    await crearFactura(body as any,1,"administrador");

    // Verificar los cálculos realizados
    expect(insertarFactura).toHaveBeenCalledWith(
      expect.objectContaining({
        subtotal: 225,
        descuento: 25,
        impuesto: 33.75,
        total: 258.75,
      }),
    );
  });
});
