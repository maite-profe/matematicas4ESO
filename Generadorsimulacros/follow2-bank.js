(() => {
  const block = {
    theory: 'Demostración de las relaciones fundamentales',
    circle: 'Circunferencia goniométrica',
    right: 'Triángulos rectángulos',
    double: 'Problemas de doble tangente',
    split: 'Triángulos mediante una altura',
    components: 'Coordenadas y módulo de un vector',
    operations: 'Operaciones y dirección de vectores',
    points: 'Punto medio, simétrico y alineación',
    lines: 'Ecuaciones de la recta',
    position: 'Posición relativa y puntos de corte entre rectas'
  };
  const bank = window.QUESTION_BANK ||= [];
  const math = expression => '\\(' + expression + '\\)';
  const raw = String.raw;
  const lines = (...items) => '\\begin{gathered}' + items.join('\\\\[3pt]') + '\\end{gathered}';
  const point = ([x, y]) => '(' + x + ',' + y + ')';
  const system = (first, second) => '\\begin{cases}' + first + '\\\\' + second + '\\end{cases}';
  const subtract = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const addVectors = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const decimal = value => String(Math.round(value * 100) / 100).replace('.', '{,}');
  const radians = value => value * Math.PI / 180;
  const degrees = value => value * 180 / Math.PI;
  const sin = value => Math.sin(radians(value));
  const cos = value => Math.cos(radians(value));
  const tan = value => Math.tan(radians(value));

  function add(topic, prefix, items, model) {
    items.forEach(([prompt, answerLatex, partsText], index) => {
      bank.push({
        id: 'S2-' + prefix + '-' + String(index + 1).padStart(2, '0'),
        block: block[topic],
        prompt,
        answerLatex,
        partsText,
        model
      });
    });
  }

  const identities = raw`\sin^2\alpha+\cos^2\alpha=1,\qquad \tan\alpha=\frac{\sin\alpha}{\cos\alpha}`;
  const ratioProof = raw`\frac{\sin\alpha}{\cos\alpha}=\frac{a/c}{b/c}=\frac ab=\tan\alpha`;
  const pythagorasProof = raw`a^2+b^2=c^2\ \Longrightarrow\ \frac{a^2}{c^2}+\frac{b^2}{c^2}=1`;
  const geometryProof = raw`P=(\cos\alpha,\sin\alpha),\quad OP=1\ \Longrightarrow\ \cos^2\alpha+\sin^2\alpha=1`;
  const condition = raw`\cos\alpha\ne0`;
  add('theory', 'TEO', [
    ['Enuncia y demuestra las dos relaciones fundamentales para un ángulo agudo. Usa un triángulo con cateto opuesto ' + math('a') + ', adyacente ' + math('b') + ' e hipotenusa ' + math('c') + '. Indica cuándo está definida la tangente.', lines(identities, pythagorasProof, ratioProof, condition)],
    ['En la circunferencia de radio 1, indica qué representan las dos coordenadas del punto de un ángulo. Usa su distancia al origen para demostrar la relación entre seno y coseno.', lines(geometryProof)],
    ['Expresa seno, coseno y tangente con los lados de un triángulo rectángulo. Demuestra la relación entre las tres razones y explica cuándo se puede dividir por el coseno.', lines(raw`a:\text{opuesto},\ b:\text{adyacente},\ c:\text{hipotenusa}`, raw`\sin\alpha=a/c,\quad\cos\alpha=b/c,\quad\tan\alpha=a/b`, ratioProof, condition)],
    ['Un triángulo rectángulo tiene hipotenusa 1. Expresa los catetos en función de un ángulo agudo y demuestra la relación entre los cuadrados de sus razones seno y coseno.', lines(raw`a=\sin\alpha,\quad b=\cos\alpha,\quad a^2+b^2=1`, raw`\sin^2\alpha+\cos^2\alpha=1`)],
    ['Enuncia las dos relaciones fundamentales. Demuestra la primera con la circunferencia goniométrica y comprueba, con un triángulo rectángulo, por qué la tangente es el cociente de las otras dos razones.', lines(identities, geometryProof, ratioProof, condition)]
  ]);

  const functions = ['\\sin', '\\cos', '\\tan'];
  const sign = [[1, -1, -1], [-1, -1, 1], [-1, 1, -1]];
  const expressions = [raw`180^\circ-\alpha`, raw`180^\circ+\alpha`, raw`360^\circ-\alpha`];
  const pairs54 = [
    [[0, 0], [0, 1], [0, 2]],
    [[1, 0], [1, 1], [1, 2]],
    [[2, 0], [2, 1], [2, 2]],
    [[0, 0], [1, 1], [2, 2]],
    [[2, 1], [1, 0], [0, 2]]
  ];
  const expression = ([angle, fn]) => functions[fn] + '(' + expressions[angle] + ')';
  const signed = (factor, value) => (factor < 0 ? '-' : '') + value;
  const parts = (items, format) => items.map((item, index) => String.fromCharCode(97 + index) + ') ' + format(item)).join('  ·  ');
  const resultParts = (items, format) => items.map((item, index) => String.fromCharCode(97 + index) + ')\\;' + format(item)).join('\\qquad ');
  add('circle', 'CG54', pairs54.map(items => [
    'Sea ' + math(raw`\alpha`) + ' un ángulo agudo. Sitúa en la circunferencia los ángulos de los apartados. Expresa las razones en función de las de ' + math(raw`\alpha`) + ' y justifica sus signos. ' + parts(items, item => math(expression(item))),
    lines(...items.map(([angle, fn]) => expression([angle, fn]) + '=' + signed(sign[angle][fn], functions[fn] + raw`\alpha`)))
  ]), '54');

  const exact55 = [
    [0, [raw`\frac5{13}`, raw`\frac{12}{13}`, raw`\frac5{12}`], [[0, 1], [2, 0], [1, 2]]],
    [1, [raw`\frac34`, raw`\frac{\sqrt7}4`, raw`\frac{3\sqrt7}7`], [[1, 0], [2, 1], [0, 2]]],
    [2, [raw`\frac35`, raw`\frac45`, raw`\frac34`], [[0, 2], [1, 0], [2, 1]]],
    [0, [raw`\frac37`, raw`\frac{2\sqrt{10}}7`, raw`\frac{3\sqrt{10}}{20}`], [[1, 1], [0, 2], [2, 0]]],
    [1, [raw`\frac{\sqrt{21}}5`, raw`\frac25`, raw`\frac{\sqrt{21}}2`], [[0, 0], [1, 1], [2, 2]]]
  ];
  add('circle', 'CG55', exact55.map(([given, values, items]) => [
    'Sabiendo que ' + math(functions[given] + raw`\alpha=` + values[given]) + ' y que ' + math(raw`\alpha`) + ' es agudo, calcula las siguientes razones de forma exacta sin calcular el ángulo. ' + parts(items, item => math(expression(item))),
    resultParts(items, ([angle, fn]) => signed(sign[angle][fn], values[fn]))
  ]), '55');

  add('circle', 'CG56', [[145,220,310],[125,255,330],[160,205,295],[110,235,320],[155,200,285]].map(angles => [
    'Sitúa los ángulos ' + math(angles.join(raw`^\circ,\ `) + raw`^\circ`) + ' en la circunferencia goniométrica. Expresa su seno, coseno y tangente mediante las razones de un ángulo agudo.',
    lines(...angles.map((angle, quadrant) => {
      const reference = [180 - angle, angle - 180, 360 - angle][quadrant];
      return angle + raw`^\circ:\quad ` + functions.map((fn, index) => signed(sign[quadrant][index], fn + ' ' + reference + raw`^\circ`)).join(raw`,\quad `);
    }))
  ]), '56');

  add('right', 'TR', [
    ['Una rampa recta mide 180 m a lo largo de su recorrido y salva un desnivel de 42 m. Halla la inclinación y la longitud de su proyección horizontal.', raw`\alpha\approx ` + decimal(degrees(Math.asin(42 / 180))) + raw`^\circ,\quad d\approx ` + decimal(Math.sqrt(180 ** 2 - 42 ** 2)) + raw`\ \mathrm m`],
    ['En terreno horizontal se coloca un instrumento a 1,50 m del suelo y a 24 m de la base de un mástil. Mide un ángulo de elevación de 37° hasta la punta. Halla la altura total.', raw`h\approx ` + decimal(1.5 + 24 * tan(37)) + raw`\ \mathrm m`],
    ['Un triángulo rectángulo tiene hipotenusa de 17 cm y un cateto de 8 cm. Halla el otro cateto y los dos ángulos agudos.', raw`b=15\ \mathrm{cm},\quad \alpha\approx ` + decimal(degrees(Math.asin(8 / 17))) + raw`^\circ,\quad\beta\approx ` + decimal(degrees(Math.acos(8 / 17))) + raw`^\circ`],
    ['Desde lo alto de un mirador, a 28 m sobre el nivel del agua, se ve una boya con un ángulo de depresión de 36°. Halla la distancia horizontal y la longitud de la visual.', raw`d\approx ` + decimal(28 / tan(36)) + raw`\ \mathrm m,\quad \ell\approx ` + decimal(28 / sin(36)) + raw`\ \mathrm m`],
    ['Una escalera se apoya en una pared vertical. Su base está a 2,4 m de la pared y forma 62° con el suelo horizontal. Calcula su longitud y la altura a la que llega.', raw`\ell\approx ` + decimal(2.4 / cos(62)) + raw`\ \mathrm m,\quad h\approx ` + decimal(2.4 * tan(62)) + raw`\ \mathrm m`]
  ]);

  function nearAnswer(gap, far, near) {
    const distance = gap * tan(far) / (tan(near) - tan(far));
    return raw`h\approx ` + decimal(distance * tan(near)) + raw`\ \mathrm m,\quad d_{\text{cercana}}\approx ` + decimal(distance) + raw`\ \mathrm m`;
  }
  function betweenAnswer(gap, first, second, sightLines) {
    const height = gap / (1 / tan(first) + 1 / tan(second));
    const distance = angle => decimal(height / (sightLines ? sin(angle) : tan(angle)));
    return raw`h\approx ` + decimal(height) + raw`\ \mathrm m,\quad d_A\approx ` + distance(first) + raw`\ \mathrm m,\quad d_B\approx ` + distance(second) + raw`\ \mathrm m`;
  }
  add('double', 'DT', [
    ['Desde un punto del suelo horizontal se observa la parte superior de una torre con un ángulo de elevación de 33°. Tras avanzar 22 m en línea recta hacia su base, el ángulo pasa a 54°. Calcula la altura y la distancia a la base desde el segundo punto.', nearAnswer(22,33,54)],
    ['Las bases A y B de dos torres de igual altura distan 120 m. Desde un punto del segmento AB se ven sus extremos superiores con ángulos de elevación de 38° hacia A y 27° hacia B. Calcula la altura y las distancias desde el punto de observación a las bases.', betweenAnswer(120,38,27,false)],
    ['Desde un camino horizontal se ve la copa de un árbol con un ángulo de elevación de 24°. Al avanzar 18 m en línea recta hacia el árbol, el ángulo pasa a 41°. Halla su altura y la distancia horizontal desde el segundo punto al tronco.', nearAnswer(18,24,41)],
    ['Dos observadores A y B están separados 84 m. Ven un globo con ángulos de elevación de 42° y 57°, respectivamente. La proyección vertical del globo cae entre ellos. Halla la altura del globo y la longitud de cada visual.', betweenAnswer(84,42,57,true)],
    ['Sobre una azotea se instala una antena vertical de 5 m. Desde un punto del suelo horizontal, la azotea se ve bajo un ángulo de 34° y la punta de la antena bajo un ángulo de 46°. Halla la altura del edificio y la distancia horizontal desde su base al punto de observación.', raw`h\approx ` + decimal(5 * tan(34) / (tan(46) - tan(34))) + raw`\ \mathrm m,\quad d\approx ` + decimal(5 / (tan(46) - tan(34))) + raw`\ \mathrm m`]
  ]);

  add('split', 'ALT', [
    ['En un triángulo ABC, la base AC mide 24 cm, el lado AB mide 15 cm y el ángulo A mide 48°. Traza la altura desde B. Calcula la altura, el área y la longitud de BC.', raw`h\approx ` + decimal(15 * sin(48)) + raw`\ \mathrm{cm},\quad S\approx ` + decimal(12 * 15 * sin(48)) + raw`\ \mathrm{cm}^2,\quad BC\approx ` + decimal(Math.hypot(24 - 15 * cos(48), 15 * sin(48))) + raw`\ \mathrm{cm}`],
    ['Dos caminos parten de A y B, separados 800 m, y llegan a un mirador M. Los ángulos interiores en A y B son 37° y 52°, respectivamente. Traza la altura desde M. Calcula la longitud de ambos caminos e indica cuál es más largo.', (() => {
      const height = 800 / (1 / tan(37) + 1 / tan(52));
      return raw`AM\approx ` + decimal(height / sin(37)) + raw`\ \mathrm m,\quad BM\approx ` + decimal(height / sin(52)) + raw`\ \mathrm m,\quad AM>BM`;
    })()],
    ['Las dos vertientes iguales de un tejado forman 32° con la horizontal. Entre los aleros hay 9 m. Calcula la altura de la cumbrera sobre los aleros y la longitud de cada vertiente.', raw`h\approx ` + decimal(4.5 * tan(32)) + raw`\ \mathrm m,\quad \ell\approx ` + decimal(4.5 / cos(32)) + raw`\ \mathrm m`],
    ['Una estructura triangular isósceles tiene lados iguales de 13 cm y un ángulo de 46° entre ellos. Traza la altura correspondiente a la base. Halla la base y el área.', raw`b\approx ` + decimal(26 * sin(23)) + raw`\ \mathrm{cm},\quad S\approx ` + decimal(13 ** 2 * sin(23) * cos(23)) + raw`\ \mathrm{cm}^2`],
    ['La base AB de un triángulo mide 20 m. Los ángulos interiores en A y B son 40° y 65°. Traza la altura desde el tercer vértice y calcula la altura y el área.', (() => {
      const h = 20 / (1 / tan(40) + 1 / tan(65));
      return raw`h\approx ` + decimal(h) + raw`\ \mathrm m,\quad S\approx ` + decimal(10 * h) + raw`\ \mathrm m^2`;
    })()]
  ]);

  const radicalLength = ([x, y]) => {
    const squared = x * x + y * y;
    const root = Math.sqrt(squared);
    if (Number.isInteger(root)) return String(root);
    for (let factor = Math.floor(root); factor > 1; factor--) {
      if (squared % (factor ** 2) === 0) return factor + raw`\sqrt{` + squared / factor ** 2 + '}';
    }
    return raw`\sqrt{` + squared + '}';
  };
  const displacements = [
    [[-3,2],[5,-2],[5,-1],[3,7]], [[2,-4],[-1,3],[3,2],[2,-1]],
    [[-4,-1],[1,2],[1,4],[4,-2]], [[3,5],[-5,1],[-4,1],[2,1]],
    [[-2,-5],[2,1],[6,2],[-1,4]]
  ];
  add('components', 'VM', displacements.map(([a, b, u, v]) => {
    const first = addVectors(a, u), second = addVectors(b, v), displacement = subtract(second, first);
    return [
      'Dos robots salen de ' + math('A' + point(a)) + ' y ' + math('B' + point(b)) + '. Sus desplazamientos son ' + math(raw`\vec u=` + point(u)) + ' y ' + math(raw`\vec v=` + point(v)) + ', respectivamente. Halla las posiciones finales, el vector que va de la primera a la segunda y su módulo.',
      raw`A'=` + point(first) + raw`,\quad B'=` + point(second) + raw`,\quad\overrightarrow{A'B'}=` + point(displacement) + raw`,\quad |\overrightarrow{A'B'}|=` + radicalLength(displacement)
    ];
  }));

  const vectorPairs = [[[6,-4],[9,-6]], [[-4,2],[6,-3]], [[-2,-6],[3,9]], [[8,6],[4,3]], [[4,-6],[6,-9]]];
  add('operations', 'VO', vectorPairs.map(([u, v]) => [
    'Dados ' + math(raw`\vec u=` + point(u)) + ' y ' + math(raw`\vec v=` + point(v)) + ', calcula ' + math(raw`\vec u+\vec v,\ \vec u-\vec v,\ \frac12\vec u`) + '. Después, determina ' + math('k') + ' para que ' + math(raw`\vec w=` + point([v[0], 'k'])) + ' tenga la misma dirección que ' + math(raw`\vec u`) + '.',
    raw`\vec u+\vec v=` + point(addVectors(u,v)) + raw`,\quad \vec u-\vec v=` + point(subtract(u,v)) + raw`,\quad \tfrac12\vec u=` + point(u.map(value => value / 2)) + raw`,\quad k=` + v[1]
  ]));

  const pointSets = [
    [[-3,4],[5,-2],[4,3]], [[-2,1],[4,5],[3,-2]], [[2,-3],[-4,1],[1,4]],
    [[0,1],[4,3],[-1,3]], [[-5,-2],[1,4],[0,-3]]
  ];
  add('points', 'VP', pointSets.map(([a,b,c]) => {
    const midpoint = addVectors(a,b).map(value => value / 2);
    const reflection = subtract(midpoint.map(value => 2 * value), c);
    const aligned = addVectors(b, subtract(b,a));
    return [
      'Dados ' + math('A' + point(a)) + ', ' + math('B' + point(b)) + ' y ' + math('C' + point(c)) + ', halla el punto medio ' + math('M') + ' de ' + math('AB') + ' y el simétrico de ' + math('C') + ' respecto de ' + math('M') + '. Determina ' + math('k') + ' para que ' + math('D' + point(['k', aligned[1]])) + ' esté alineado con ' + math('A') + ' y ' + math('B') + '.',
      raw`M=` + point(midpoint) + raw`,\quad C'=` + point(reflection) + raw`,\quad k=` + aligned[0]
    ];
  }));

  add('lines', 'REC', [
    ['Escribe las ecuaciones vectorial, paramétricas, continua, explícita y general de la recta que pasa por ' + math('P(-2,4)') + ' y tiene vector director ' + math('(3,-2)') + '.', lines(raw`(x,y)=(-2,4)+t(3,-2)`, system('x=-2+3t','y=4-2t'), raw`\frac{x+2}3=\frac{y-4}{-2}`, raw`y=-\frac23x+\frac83,\quad 2x+3y-8=0`)],
    ['Dada la recta ' + math(system('x=2+3t','y=-1+2t')) + ', indica un punto, un vector director y la pendiente. Represéntala.', raw`P=(2,-1),\quad \vec v=(3,2),\quad m=\frac23,\quad y=\frac23x-\frac73`],
    ['Escribe en forma general la recta que pasa por ' + math('A(-4,3)') + ' y es paralela al eje ' + math('Y') + ' y la recta que pasa por ' + math('B(2,-1)') + ' y es paralela al eje ' + math('X') + '. Da un vector director de cada una.', raw`x+4=0,\ \vec u=(0,1);\qquad y+1=0,\ \vec v=(1,0)`],
    ['Halla las ecuaciones general y explícita de la recta que pasa por ' + math('P(3,-2)') + ' y es perpendicular a ' + math('2x-5y+7=0') + '. Indica un vector director.', raw`5x+2y-11=0,\quad y=-\frac52x+\frac{11}2,\quad \vec v=(2,-5)`],
    ['Escribe las ecuaciones vectorial, paramétricas y general de la recta que pasa por ' + math('A(1,-2)') + ' y ' + math('B(5,4)') + '.', lines(raw`(x,y)=(1,-2)+t(2,3)`, system('x=1+2t','y=-2+3t'), raw`3x-2y-7=0`)]
  ]);

  const relative = [
    [['2x-3y=8','x+y=4',raw`\text{Secantes en }(4,0)`], ['x+2y=5','2x+4y=14',raw`\text{Paralelas distintas}`], ['3x-y=2',system('x=1+t','y=1+3t'),raw`\text{Coincidentes}`]],
    [['x+y=1','x-y=3',raw`\text{Secantes en }(2,-1)`], ['2x-y=3','4x-2y=7',raw`\text{Paralelas distintas}`], ['y=2x+1',system('x=t','y=1+2t'),raw`\text{Coincidentes}`]],
    [['x=-1','y=4',raw`\text{Secantes en }(-1,4)`], ['y=3','y=-2',raw`\text{Paralelas distintas}`], ['2x+y=4','4x+2y=8',raw`\text{Coincidentes}`]],
    [['y=2x-3','x+y=6',raw`\text{Secantes en }(3,3)`], ['3x+y=8',system('x=t','y=2-3t'),raw`\text{Paralelas distintas}`], ['x-y=5',raw`\frac{x-5}{2}=\frac y2`,raw`\text{Coincidentes}`]],
    [['2x+y=7',system('x=1+t','y=1+t'),raw`\text{Secantes en }(\frac73,\frac73)`], ['y=-2x+3','2x+y=1',raw`\text{Paralelas distintas}`], ['x+3y=6',system('x=6-3t','y=t'),raw`\text{Coincidentes}`]]
  ];
  add('position', 'POS', relative.map(items => [
    'Estudia la posición relativa de cada pareja. Calcula el punto de corte si las rectas son secantes.',
    lines(...items.map(([, ,answer], index) => String.fromCharCode(97 + index) + raw`)\quad ` + answer)),
    items.map(([r,s], index) => String.fromCharCode(97 + index) + ') ' + math('r:\\ ' + r + raw`,\qquad s:\ ` + s))
  ]));

  window.FOLLOW2_BLOCKS = block;
})();
