function ListsComponent() {
  return (
    <div>
      <h2>ListsComponent</h2>

      <h3>Неупорядоченный список</h3>
      <ul>
        <li>Пункт 1</li>
        <li>
          Пункт 2 (с вложенным списком)
          <ul>
            <li>Вложенный пункт A</li>
            <li>Вложенный пункт B</li>
          </ul>
        </li>
      </ul>

      <h3>Упорядоченный список</h3>
      <ol>
        <li>Шаг 1</li>
        <li>
          Шаг 2 (с вложенным списком)
          <ol>
            <li>Еще элемент</li>
          </ol>
        </li>
      </ol>
    </div>
  );
}

export default ListsComponent;
