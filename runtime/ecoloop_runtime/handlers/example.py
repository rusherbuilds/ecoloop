def echo_handler(node, inputs_by_contract, config, context):
    """Example plugin only. Replace with a real, contract-preserving domain handler."""
    output_contracts=[x['contract'] for x in node.get('outputs',[])]
    if len(output_contracts)!=1:
        raise ValueError('Example echo handler supports exactly one output contract')
    input_items=[item for values in inputs_by_contract.values() for item in values]
    if len(input_items)!=1:
        raise ValueError('Example echo handler requires exactly one input payload')
    return {output_contracts[0]: input_items[0]}
