# Ejercicio 5

Durante el desarrollo del Ejercicio 5, donde se crearon los componentes `Profile` y `Avatar`, surgieron varias preguntas importantes sobre los fundamentos de React. A continuación se documentan las respuestas a dichas preguntas.

---

### 1. ¿Qué significa `className` en React?

`className` es el equivalente en JSX al atributo `class` del HTML estándar.

La razón de esta diferencia es que el código JSX se transforma en JavaScript. En JavaScript, `class` es una palabra reservada que se utiliza para definir clases (en el contexto de la programación orientada a objetos). Para evitar conflictos de sintaxis, React utiliza `className` en su lugar.

Durante el proceso de renderizado, React convierte `className` en un atributo `class` en el HTML final que se muestra en el navegador.

**Ejemplo:**

*   **En JSX (`.jsx`):**
    ```jsx
    <div className="avatar">...</div>
    ```
*   **En HTML (resultado en el navegador):**
    ```html
    <div class="avatar">...</div>
    ```

---

### 2. ¿Las `props` tienen un límite?

Técnicamente, **no existe un límite** predefinido en la cantidad de `props` que se pueden pasar a un componente.

Sin embargo, en la práctica, un componente que recibe una cantidad excesiva de `props` (por ejemplo, más de 7-10) suele ser una señal de que su diseño puede mejorarse. Esto puede indicar que el componente tiene demasiadas responsabilidades.

**Buenas prácticas para manejar muchas `props`:**

*   **Agrupar `props` relacionadas en objetos:** En lugar de pasar datos de un usuario como `userName`, `userAge`, `userEmail`, es mejor pasar un solo objeto `user={{ name, age, email }}`.
*   **Composición de componentes:** Dividir un componente grande y complejo en varios componentes más pequeños y especializados.
*   **Uso de `children`:** Para pasar elementos JSX directamente dentro de un componente, lo cual es muy útil para componentes "contenedores" como tarjetas o modales.

---

### 3. ¿Quién define las `props`?

Las `props` son definidas y asignadas por el **componente padre** cuando renderiza a un **componente hijo**.

El flujo de datos en React es **unidireccional** (de arriba hacia abajo).

1.  El componente padre "posee" los datos o las funciones que el hijo necesita.
2.  Al llamar al componente hijo, el padre le pasa esos datos como si fueran atributos de una etiqueta HTML.
3.  El componente hijo recibe estos datos en un único objeto llamado `props`.
4.  Importante: Las `props` son de solo lectura para el componente hijo. Un hijo nunca debe modificar las `props` que recibe.

**Ejemplo del ejercicio:**

*   **Componente Padre:** `Profile`
*   **Componente Hijo:** `Avatar`

El componente `Profile` define los datos de cada científico y se los pasa al componente `Avatar` al momento de renderizarlo:

```jsx
// Profile (padre) define y pasa las props
<Avatar 
  person={{ name: 'Katsuko Saruhashi', imageId: 'Yfe0qp2' }} 
  size={100} 
/>
