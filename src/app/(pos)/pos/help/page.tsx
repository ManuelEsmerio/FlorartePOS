'use client';

import { useRouter } from 'next/navigation';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ArrowLeft,
  LogIn,
  ShoppingCart,
  Sparkles,
  ClipboardCheck,
  AlertTriangle,
  Mail,
  Phone,
  LifeBuoy,
} from 'lucide-react';

const helpTopics = [
  {
    title: 'Primeros Pasos y Acceso',
    icon: LogIn,
    content: (
      <div className="space-y-4">
        <p><strong>Acceso con PIN:</strong> Cada vendedor tiene un PIN único de 4 dígitos. Selecciónalo en la pantalla de inicio de sesión e introduce tu PIN para acceder al TPV.</p>
        <p><strong>Navegación Principal:</strong> La pantalla principal muestra el catálogo de productos. A la derecha, tienes el ticket de venta actual. Usa el menú de usuario en la esquina superior derecha para cerrar sesión o acceder a otras secciones.</p>
      </div>
    ),
  },
  {
    title: 'Realizando una Venta',
    icon: ShoppingCart,
    content: (
      <div className="space-y-4">
        <p><strong>Agregar Productos:</strong> Toca cualquier producto del catálogo para añadirlo al ticket. Se agregará una unidad por defecto.</p>
        <p><strong>Modificar Cantidad:</strong> En el ticket, usa los botones `+` y `-` junto a cada producto para ajustar la cantidad.</p>
        <p><strong>Eliminar Producto:</strong> Para quitar un producto del ticket, deslízalo completamente hacia la derecha con el dedo.</p>
        <p><strong>Pagar:</strong> Una vez que el ticket esté listo, presiona el botón "Pagar Ahora". Serás llevado a la pantalla de checkout para seleccionar el método de pago y completar la transacción.</p>
      </div>
    ),
  },
  {
    title: 'Asistente de Arreglos Personalizados',
    icon: Sparkles,
    content: (
      <div className="space-y-4">
        <p><strong>Iniciar Asistente:</strong> En el catálogo, toca el botón del Asistente [F3] para empezar a crear un arreglo floral desde cero.</p>
        <p><strong>Construir la Receta:</strong> Define un presupuesto y añade tallos de flores y follaje desde el catálogo del asistente. El sistema calculará el costo total en tiempo real.</p>
        <p><strong>Añadir al Carrito:</strong> Cuando termines, presiona "Añadir al Carrito" y el arreglo personalizado aparecerá en el ticket como un solo ítem.</p>
      </div>
    ),
  },
  {
    title: 'Corte de Caja (Cierre de Turno)',
    icon: ClipboardCheck,
    content: (
      <div className="space-y-4">
        <p><strong>Acceder:</strong> Desde el menú de usuario o con el botón de acceso directo, ve a "Corte de Caja".</p>
        <p><strong>Conteo Físico:</strong> Usa la interfaz táctil para contar todos los billetes y monedas de tu caja. El sistema te mostrará la cantidad esperada y cualquier diferencia.</p>
        <p><strong>Registrar Gastos:</strong> Si tuviste que sacar dinero de la caja para algún gasto, regístralo en la sección "Salidas de Efectivo" antes de finalizar.</p>
        <p><strong>Finalizar Cierre:</strong> Una vez que todo esté contado y verificado, presiona "Finalizar Cierre de Turno". Recuerda que esta acción es irreversible y generará el reporte final.</p>
      </div>
    ),
  },
  {
    title: 'Solución de Problemas Comunes',
    icon: AlertTriangle,
    content: (
      <div className="space-y-4">
        <p><strong>El sistema está lento:</strong> Intenta recargar la página. Si el problema persiste, verifica tu conexión a internet. Como último recurso, contacta a soporte.</p>
        <p><strong>La terminal de tarjeta no responde:</strong> Asegúrate de que esté encendida y conectada. Reinicia la terminal si es necesario. Si el problema continúa, procesa el pago como "Efectivo" si es posible y reporta el incidente.</p>
        <p><strong>Producto no encontrado:</strong> Usa la barra de búsqueda. Si sigue sin aparecer, es posible que no esté en el inventario o esté inactivo. Consulta al administrador.</p>
      </div>
    ),
  },
];

export default function HelpPage() {
  const router = useRouter();

  return (
    <div className="h-screen flex flex-col bg-muted/20">
       <header className="flex items-center justify-between border-b px-8 py-4 bg-card shrink-0">
         <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" onClick={() => router.push('/pos')}>
                <ArrowLeft />
            </Button>
            <div className="flex items-center gap-3">
                <LifeBuoy className="text-primary text-3xl"/>
                <h2 className="text-foreground text-xl font-bold tracking-tight">Centro de Ayuda</h2>
            </div>
         </div>
         <Button onClick={() => router.push('/pos')}>Volver al TPV</Button>
      </header>

      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
                {helpTopics.map((topic, index) => (
                     <AccordionItem value={`item-${index}`} key={index} className="bg-card border-none rounded-2xl mb-4 shadow-sm overflow-hidden">
                        <AccordionTrigger className="p-6 text-lg font-bold hover:no-underline">
                           <div className="flex items-center gap-4">
                             <topic.icon className="h-6 w-6 text-primary"/>
                             {topic.title}
                           </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6 text-muted-foreground">
                            {topic.content}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
            
            <Card className="mt-12">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                        <Phone className="text-primary"/>
                        ¿Necesitas más ayuda?
                    </CardTitle>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="font-bold">Soporte Técnico</h3>
                        <p className="text-muted-foreground text-sm">Para problemas urgentes con el sistema o hardware.</p>
                        <a href="mailto:soporte@florartepos.com" className="flex items-center gap-2 mt-2 font-semibold text-primary">
                            <Mail size={16}/>
                            soporte@florartepos.com
                        </a>
                    </div>
                     <div>
                        <h3 className="font-bold">Gerencia</h3>
                        <p className="text-muted-foreground text-sm">Para preguntas sobre inventario, precios o personal.</p>
                         <a href="mailto:gerencia@florartepos.com" className="flex items-center gap-2 mt-2 font-semibold text-primary">
                            <Mail size={16}/>
                            gerencia@florartepos.com
                        </a>
                    </div>
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
