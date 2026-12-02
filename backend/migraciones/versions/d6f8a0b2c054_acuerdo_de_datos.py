"""Acuerdo de tratamiento de datos de las organizaciones (funcionalidad 054).

Guarda qué versión del acuerdo aceptó el Referente al crear la organización y
cuándo. Las organizaciones creadas antes quedan sin versión.

Revision ID: d6f8a0b2c054
Revises: c5e7a9b1d038
Create Date: 2026-12-01 20:00:00
"""
from alembic import op
import sqlalchemy as sa

revision = 'd6f8a0b2c054'
down_revision = 'c5e7a9b1d038'
branch_labels = None
depends_on = None


def upgrade():
    """Agrega ``version_acuerdo_datos`` y ``acuerdo_datos_aceptado_en`` a ``organizaciones``."""
    with op.batch_alter_table('organizaciones') as tabla:
        tabla.add_column(sa.Column('version_acuerdo_datos', sa.String(20), nullable=True))
        tabla.add_column(sa.Column('acuerdo_datos_aceptado_en', sa.DateTime(), nullable=True))


def downgrade():
    """Quita las dos columnas."""
    with op.batch_alter_table('organizaciones') as tabla:
        tabla.drop_column('acuerdo_datos_aceptado_en')
        tabla.drop_column('version_acuerdo_datos')
