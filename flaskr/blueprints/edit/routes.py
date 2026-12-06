from . import bp
from flask import render_template, request, json
from flaskr.seed import fill_db
from pathlib import Path

@bp.route('/editor')
def editor():
    return render_template('admin/editor.html')

@bp.route('/<protagonista>', methods=['POST'])
def editar(protagonista):
    dados = request.get_json()

    caminho = Path(__file__).resolve().parents[3] / "data" / f"{protagonista}.json"

    with open(caminho, "w", encoding="utf-8") as arquivo:
        json.dump(dados, arquivo, ensure_ascii=False, indent=4)

    fill_db()

    return {"mensagem": "Sucesso!"}, 200