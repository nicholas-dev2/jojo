from . import bp
from flask import render_template

@bp.route('/')
def home():
    return render_template('index.html')

@bp.route('/<nome>')
def personagem(nome):
    return render_template(
        'personagem.html',
        nome=nome
    )