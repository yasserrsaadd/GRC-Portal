const data = [
  { title: 'Standards Completed', value: '5', symb: '/52' },
  { title: 'Progress', value: '76', symb: '%' },
  { title: 'Need Attention', value: '1', symb: '' },
];

function StandardsBoard() {
  return (
    <div className="mt-8 grid gird-cols-1 lg:grid-cols-3 gap-5">
      {data.map((card, i) => (
        <div
          key={i}
          className="border-l-4 rounded-lg border-primary bg-bg-3 dark:bg-transparent p-5 text-center flex flex-col gap-3"
        >
          <p className="text-3xl font-semibold text-primary">
            {card.value}
            {card.symb}
          </p>
          <p className="text-text-muted text-xl">{card.title}</p>
        </div>
      ))}
    </div>
  );
}

export default StandardsBoard;
