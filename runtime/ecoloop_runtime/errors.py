class WorkflowError(Exception):
    """Base runtime error."""
class ConfigurationError(WorkflowError): pass
class HandlerNotConfigured(WorkflowError): pass
class ModelNotConfigured(WorkflowError): pass
class ContractValidationError(WorkflowError): pass
class CycleExecutionError(WorkflowError): pass
