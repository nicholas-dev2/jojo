from . import bp
from flaskr.database import get_db
from flask import jsonify

@bp.route('/<nome>')
def buscar_personagem(nome):
    db = get_db()

    protagonista = db.execute('SELECT * FROM personagens WHERE slug = ?', 
        (nome,)).fetchone()
    
    if protagonista is None:
        return jsonify({'erro': 'Personagem não encontrado'}), 404
    
    secoes = db.execute(
        'SELECT * FROM secoes WHERE personagem_id = ?',
    (protagonista['id'],)).fetchall()

    resultado = dict(protagonista)
    resultado['secoes'] = []

    for secao in secoes:
        habilidades = db.execute(
            'SELECT * FROM habilidades WHERE secao_id = ?',
            (secao['id'],)
        ).fetchall()

        secao_dict = dict(secao)
        secao_dict['habilidades'] = [
            dict(habilidade) for habilidade in habilidades
        ]

        resultado['secoes'].append(secao_dict)

    return jsonify(resultado)